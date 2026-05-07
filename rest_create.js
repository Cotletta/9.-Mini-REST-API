const http = require('http');
const fs = require('fs');

const port = process.argv[2];

const server = http.createServer((req, res) => {
    // 1. Перевіряємо шлях та метод
    if (req.method === 'POST' && req.url === '/items') {
        let body = '';

        // 2. Збираємо дані з потоку (request stream)
        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                // Парсимо новий об'єкт, який прислав клієнт
                const newItem = JSON.parse(body);

                // 3. Читаємо поточний стан data.json
                fs.readFile('data.json', 'utf8', (err, data) => {
                    let items = [];
                    if (!err) {
                        items = JSON.parse(data);
                    }

                    // 4. Додаємо новий елемент до масиву
                    items.push(newItem);

                    // 5. Записуємо оновлений масив назад у файл
                    fs.writeFile('data.json', JSON.stringify(items, null, 2), (err) => {
                        if (err) {
                            res.writeHead(500);
                            return res.end();
                        }

                        // 6. Повертаємо статус 201 та створений об'єкт
                        res.writeHead(201, { 'Content-Type': 'application/json' });
                        res.end(JSON.stringify(newItem));
                    });
                });
            } catch (e) {
                // Якщо присланий JSON був некоректним
                res.writeHead(400);
                res.end();
            }
        });
    } else {
        // Якщо маршрут або метод неправильні
        res.writeHead(404);
        res.end();
    }
});

server.listen(port);