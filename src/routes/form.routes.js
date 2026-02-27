// Express framework-ийг оруулж ирж байна
// Router ашиглахын тулд Express хэрэгтэй
const express = require('express');

// express.Router() ашиглан router объект үүсгэж байна
// Энэ router нь /form гэсэн prefix-тэй холбогдоно (app.js дээр)
const router = express.Router();

/*
-------------------------------------------------
POST /form/login
-------------------------------------------------

Client-оос HTML form эсвэл Postman-оор
x-www-form-urlencoded өгөгдөл ирнэ

Жишээ:
email=neo@test.com&pass=123456
*/

/**
 * POST /form/login
 * Content-Type: application/x-www-form-urlencoded
 * Response дээр email-г буцаана
 */
router.post('/login', (req, res) => {
  // express.urlencoded() middleware-ийн ачаар
  // req.body дотор form-ийн өгөгдөл орж ирсэн байна
  //
  // Жишээ:
  // req.body = { email: 'neo@test.com', pass: '123456' }
  const { email, pass } = req.body;

  // -------------------------------
  // 1️⃣ Энгийн validation
  // -------------------------------
  // email эсвэл pass байхгүй бол
  // client буруу request явуулсан гэж үзнэ
  if (!email || !pass) {
    // 400 = Bad Request
    // Client талын алдаа
    return res.status(400).json({
      success: false,
      message: 'email болон pass заавал хэрэгтэй'
    });
  }

  // -------------------------------
  // 2️⃣ Бүх зүйл зөв бол
  // -------------------------------
  // Амжилттай response буцаана
  // (Жинхэнэ төсөл дээр энд auth logic орно)
  res.json({
    success: true,
    email // frontend-д буцааж өгч байна
  });
});

// Энэ router-ийг гадагш export хийж байна
// app.js дээр:
// app.use('/form', formRoutes)
// гэж холбогдоно
module.exports = router;