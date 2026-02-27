// Express framework-ийг require хийж байна
// Router ашиглахын тулд Express хэрэгтэй
const express = require('express');

// express.Router() ашиглан router объект үүсгэж байна
// Энэ router нь /api гэсэн prefix-тэй холбогдоно (app.js дээр)
const router = express.Router();

/*
-------------------------------------------------
POST /api/profile
-------------------------------------------------

Client-оос JSON өгөгдөл ирнэ

Жишээ:
{
  "name": "Neo",
  "age": 20
}

Энэ route нь:
- JSON body хүлээн авна
- Энгийн validation хийнэ
- profile object буцаана
*/

/**
 * POST /api/profile
 * Content-Type: application/json
 * Response: { success: true, profile: ... }
 */
router.post('/profile', (req, res) => {

  // express.json() middleware-ийн ачаар
  // JSON body parse хийгдээд req.body дотор орсон байна
  //
  // Жишээ:
  // req.body = { name: 'Neo', age: 20 }
  const { name, age } = req.body;

  // -------------------------------
  // 1️⃣ name шалгах (validation)
  // -------------------------------
  // name:
  // - байх ёстой
  // - string төрөлтэй байх ёстой
  if (!name || typeof name !== 'string') {
    // 400 = Bad Request
    // Client буруу өгөгдөл явуулсан
    return res.status(400).json({
      success: false,
      message: 'name буруу байна'
    });
  }

  // -------------------------------
  // 2️⃣ age шалгах (validation)
  // -------------------------------
  // age:
  // - undefined биш
  // - тоо байх ёстой
  if (age === undefined || isNaN(age)) {
    return res.status(400).json({
      success: false,
      message: 'age буруу байна'
    });
  }

  // -------------------------------
  // 3️⃣ Бүх validation амжилттай
  // -------------------------------
  // Амжилттай response буцаана
  res.json({
    success: true,
    profile: {
      name,                 // client-оос ирсэн нэр
      age: Number(age),     // string байж магадгүй тул number болгож байна
      createdAt: new Date().toISOString() // сервер дээр үүсгэсэн цаг
    }
  });
});

// Router-ийг гадагш export хийж байна
// app.js дээр:
// app.use('/api', apiRoutes);
// гэж холбогдоно
module.exports = router;