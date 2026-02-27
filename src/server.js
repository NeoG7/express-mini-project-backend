// ./app.js файлаас Express application-ийг оруулж ирж байна
// app.js дотор:
//  - express.json(), urlencoded()
//  - routes (/api, /form)
// бүгд тохируулагдсан байгаа
const app = require('./app');

// Сервер ажиллах PORT дугаарыг тогтоож байна
// 3000 гэдэг нь:
// http://localhost:3000 гэсэн хаягаар сервер ажиллана гэсэн үг
const PORT = 3000;

/*
-------------------------------------------------
Express серверийг асааж байна
-------------------------------------------------
*/

// app.listen()
// 👉 Серверийг тодорхой port дээр сонсож эхлүүлнэ
// 👉 Client-оос ирэх HTTP request-үүдийг хүлээн авна
//
// PORT = 3000
// Callback function нь сервер амжилттай ассан үед 1 удаа ажиллана
app.listen(PORT, () => {
  // Сервер ассан гэдгийг terminal дээр мэдэгдэж байна
  console.log(`Server running on http://localhost:${PORT}`);
});