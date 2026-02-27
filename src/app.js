// Express framework-ийг require хийж байна
// Express нь Node.js дээр сервер, API хийхэд ашиглагддаг framework
const express = require('express');

// /routes/api.routes.js файлыг оруулж ирж байна
// Энд /api холбоотой бүх endpoint-ууд бичигдсэн
const apiRoutes = require('./routes/api.routes');

// /routes/form.routes.js файлыг оруулж ирж байна
// Энд HTML form, x-www-form-urlencoded endpoint-ууд байна
const formRoutes = require('./routes/form.routes');

// Express application (серверийн үндсэн объект) үүсгэж байна
// app = бидний сервер
const app = express();

/* 
-------------------------------------------------
1) PARSERS (Request body задлах middleware-ууд)
-------------------------------------------------
*/

// express.json()
// 👉 Client JSON өгөгдөл илгээх үед (Content-Type: application/json)
// 👉 JSON body-г уншаад JavaScript object болгож
// 👉 req.body дотор хийж өгнө
//
// Жишээ:
// Client: { "name": "Neo", "age": 20 }
// req.body = { name: "Neo", age: 20 }
app.use(express.json());

// express.urlencoded()
// 👉 HTML form эсвэл Postman-ы x-www-form-urlencoded өгөгдлийг задлана
// 👉 key=value&key2=value2 хэлбэрийг object болгоно
// 👉 req.body дотор хийж өгнө
//
// extended: true гэдэг нь:
// 👉 nested object, array зэргийг зөв parse хийх боломж олгоно
//
// Жишээ:
// email=neo@test.com&pass=123
// req.body = { email: "neo@test.com", pass: "123" }
app.use(express.urlencoded({ extended: true }));

/*
-------------------------------------------------
2) ROUTES (Маршрутууд холбох хэсэг)
-------------------------------------------------
*/

// /api гэсэн prefix-тэй бүх request
// apiRoutes файл руу дамжина
//
// Жишээ:
// POST /api/profile  --> api.routes.js доторх router
app.use('/api', apiRoutes);

// /form гэсэн prefix-тэй бүх request
// formRoutes файл руу дамжина
//
// Жишээ:
// POST /form/login --> form.routes.js доторх router
app.use('/form', formRoutes);

/*
-------------------------------------------------
3) app-ийг export хийж байна
-------------------------------------------------
*/

// Энэ app-ийг server.js дээр require хийгээд
// app.listen(...) ашиглан серверийг асаана
module.exports = app;