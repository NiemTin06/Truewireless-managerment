// Import cac thu vien can thiet
const express = require("express");
const path = require('path');

// Nap bien moi truong tu file .env
require('dotenv').config();

// Ket noi database 
const database = require('./config/database');
database.conenct();

// Khoi tao express 
const app = express();

// Cau hinh View Engine Pug
app.set("views", path.join(__dirname, 'views'))
app.set("view engine", "pug");

// Cau hinh thu muc chua cac file tinh
app.use(express.static(path.join(__dirname, 'public')))

//Cho phep sever doc va hieu du lieu dang JSON 
app.use(express.json());

// Cho phép server đọc dữ liệu gửi từ fomr 
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server đang chạy tại địa chỉ: http://localhost:${PORT}`);
});

module.exports = app;