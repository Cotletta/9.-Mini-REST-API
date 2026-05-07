const http = require('http');
const fs = require('fs');

const port = process.argv[2];

const server = http.createServer((req, res) => {
    // 1. Перевіряємо, чи це GET-запит на правильний шлях /items
    if (req.method === 'GET' && req.url === '/items') {
        
        // 2. Читаємо файл data.json
        fs.readFile('data.json', 'utf8', (err, data) => {
            if (err) {
                // Якщо файлу немає або сталася помилка читання
                res.writeHead(500);
                return res.end();
            }

            // 3. Встановлюємо статус 200 та заголовок Content-Type
            // Це каже браузеру або програмі-клієнту: "Я відправляю тобі саме JSON"
            res.writeHead(200, { 'Content-Type': 'application/json' });
            
            // 4. Відправляємо вміст файлу як тіло відповіді
            res.end(data);
        });

    } else {
        // 5. Обробка невідомих маршрутів або методів (наприклад, POST на /items)
        // Вимога: вони не повинні повертати статус 200
        res.writeHead(404);
        res.end();
    }
});

server.listen(port);