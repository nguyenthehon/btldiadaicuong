// routes/register.js
const express = require('express');
const router = express.Router();
const pg = require('../db'); // Kết nối đến database

// Hiển thị form đăng ký
router.get('/', (req, res) => {
  res.render('register');
});

// Xử lý đăng ký người dùng (POST)
router.post('/', async (req, res) => {
  const { fullname, username, password, phone } = req.body;
  const role = 'user'; // mặc định user

  if (!fullname || !username || !password || !phone) {
    return res.status(400).send('Vui lòng điền đầy đủ thông tin');
  }

  try {
    // Lấy id mới
    const result = await pg.query('SELECT MAX(id) AS max_id FROM users');
    const newId = result.rows[0].max_id !== null ? result.rows[0].max_id + 1 : 1;

    const sql = 'INSERT INTO users (id, fullname, username, password, phone, role) VALUES ($1, $2, $3, $4, $5, $6)';
    const values = [newId, fullname, username, password, phone, role];

    await pg.query(sql, values);

    setTimeout(() => {
      res.redirect('/login');
    }, 1000);

  } catch (err) {
    console.error('Lỗi khi đăng ký:', err);
    res.status(500).send('Lỗi khi đăng ký');
  }
});


module.exports = router;
