// routes/userRoutes.js
const express = require('express');
const router = express.Router();
const pg = require('../db'); // Kết nối PostgreSQL

// Trang chủ user: hiển thị bản đồ với tất cả cửa hàng
router.get('/', async (req, res) => {
  try {
    const sql = "SELECT id, address, name, long, lat, phone_number FROM car_addresses";
    const result = await pg.query(sql);
    res.render('user', { carAddresses: result.rows });
  } catch (err) {
    console.error("Lỗi khi truy vấn dữ liệu:", err);
    res.status(500).send("Lỗi server khi truy vấn dữ liệu");
  }
});

// API lấy tất cả địa điểm (dùng cho bản đồ)
router.get('/api/locations', async (req, res) => {
  try {
    const sql = "SELECT id, address, name, long, lat, phone_number FROM car_addresses";
    const result = await pg.query(sql);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi khi lấy dữ liệu");
  }
});

// API lấy thông tin 1 cửa hàng theo ID (dùng cho tìm đường hoặc hiển thị chi tiết)
router.get('/api/location/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const sql = "SELECT id, address, name, long, lat, phone_number FROM car_addresses WHERE id = $1";
    const result = await pg.query(sql, [id]);
    if (result.rows.length === 0) return res.status(404).send("Không tìm thấy cửa hàng");
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server");
  }
});

// Trang đặt xe cho user
router.get('/order/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const sql = "SELECT id, name, address, phone_number FROM car_addresses WHERE id = $1";
    const result = await pg.query(sql, [id]);
    if (result.rows.length === 0) return res.status(404).send("Không tìm thấy cửa hàng");
    res.render('order', { store: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server");
  }
});

// Xử lý gửi đơn đặt xe
router.post('/submit-order', async (req, res) => {
  try {
    const { storeId, customerName, orderDetails } = req.body;
    const sql = "INSERT INTO orders (store_id, customer_name, order_details) VALUES ($1, $2, $3)";
    await pg.query(sql, [storeId, customerName, orderDetails]);
    res.send("Đơn hàng đã được gửi thành công!");
  } catch (err) {
    console.error(err);
    res.status(500).send("Lỗi server khi xử lý đơn hàng");
  }
});

// Logout
router.get('/logout', (req, res) => {
  // Nếu dùng session, có thể thêm req.session.destroy()
  res.redirect('/trangchu'); // Quay về trang đăng nhập/trang chủ
});

module.exports = router;
