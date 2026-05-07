const http = require('http');
const fs = require('fs');

const port = process.argv[2];

const server = http.createServer((req, res) => {
    // 1. Перевіряємо метод PUT та чи шлях починається з /items/
    if (req.method === 'PUT' && req.url.startsWith('/items/')) {
        const id = parseInt(req.url.split('/')[2]);
        let body = '';

        // 2. Збираємо тіло запиту (дані для оновлення)
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                const updates = JSON.parse(body);

                // 3. Читаємо поточні дані
                fs.readFile('data.json', 'utf8', (err, data) => {
                    if (err) {
                        res.writeHead(500);
                        return res.end();
                    }

                    let items = JSON.parse(data);
                    // Знаходимо індекс об'єкта за id
                    const index = items.findIndex(item => item.id === id);

                    // 4. Якщо об'єкт не знайдено — повертаємо 404
                    if (index === -1) {
                        res.writeHead(404);
                        return res.end();
                    }

                    // 5. Оновлюємо об'єкт (зберігаємо старий id, додаємо нові поля)
                    items[index] = { ...items[index], ...updates };

                    // 6. Записуємо оновлений масив у файл
                    fs.writeFile('data.json', JSON.stringify(items, null, 2), (err) => {
                        if (err) {
                            res.writeHead(500);
                            return res.end();
                        }

                        // Повертаємо 200 та оновлений об'єкт
                        res.writeHead(200, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify(items[index]));
                    });
                });
            } catch (e) {
                res.writeHead(400); // Помилка парсингу JSON
                res.end();
            }
        });
    } else {
        res.writeHead(404);
        res.end();
    }
});

server.listen(port);