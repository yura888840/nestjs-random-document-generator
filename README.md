# NestJS Random Document Generator

Node.js 22+

```sh
npm ci
npm start
```

Откройте http://localhost:3000/documents/1 в браузере.

GET /documents/:id возвращает обычный текст в UTF-8. Допустимы целые ID от 1 до 100 без ведущих нулей. Для остальных сервер возвращает 404.

Все 100 англоязычных полевых дневников заранее сгенерированы и сохранены в documents.json. Один ID всегда возвращает один и тот же текст.
