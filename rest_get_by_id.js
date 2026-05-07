const http = require('http');
const fs = require('fs');

const port = process.argv[2];

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    // Перевіряємо, чи шлях починається з /items/ і чи це GET-запит
    if (method === 'GET' && url.startsWith('/items/')) {
        
        // Витягуємо ID з URL (беремо все, що після другого слеша)
        const parts = url.split('/');
        const id = parseInt(parts[2]);

        // Читаємо файл data.json
        fs.readFile('data.json', 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500);
                return res.end();
            }

            try {
                const items = JSON.parse(data);
                // Шукаємо елемент із відповідним id
                const item = items.find(i => i.id === id);

                if (item) {
                    // Якщо знайшли — повертаємо 200 та сам об'єкт
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(item));
                } else {
                    // Якщо не знайшли — 404
                    res.writeHead(404);
                    res.end();
                }
            } catch (e) {
                // На випадок, якщо JSON у файлі пошкоджений
                res.writeHead(500);
                res.end();
            }
        });
    } else {
        // Неправильний маршрут або метод
        res.writeHead(404);
        res.end();
    }
});

server.listen(port);