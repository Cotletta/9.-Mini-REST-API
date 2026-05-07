const http = require('http');
const fs = require('fs');

const port = process.argv[2];

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    // 1. Перевіряємо метод DELETE та маршрут /items/:id
    if (method === 'DELETE' && url.startsWith('/items/')) {
        // Витягуємо ID з URL
        const id = parseInt(url.split('/')[2]);

        // 2. Читаємо файл data.json
        fs.readFile('data.json', 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end();
            }

            try {
                let items = JSON.parse(data);
                
                // Перевіряємо, чи існує елемент із таким ID
                const itemExists = items.some(item => item.id === id);

                if (!itemExists) {
                    // Якщо елемента немає — повертаємо 404 (вимога завдання)
                    res.writeHead(404);
                    return res.end();
                }

                // 3. Фільтруємо масив, залишаючи всі елементи, крім обраного
                const filteredItems = items.filter(item => item.id !== id);

                // 4. Записуємо оновлений список назад у файл
                fs.writeFile('data.json', JSON.stringify(filteredItems, null, 2), (err) => {
                    if (err) {
                        res.writeHead(500);
                        return res.end();
                    }

                    // 5. Успіх — повертаємо статус 200
                    res.writeHead(200);
                    res.end();
                });
            } catch (e) {
                res.writeHead(500);
                res.end();
            }
        });
    } else {
        // Неправильний метод або шлях
        res.writeHead(404);
        res.end();
    }
});

server.listen(port);