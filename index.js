const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send(`
    <h1>ข้อมูลนักศึกษา</h1>
    <p>รหัสนักศึกษา : 69319011248</p>
    <p>ชื่อ : นายเกิดไชย์ พรหมบรรดาโชค</p>
  `);
});

app.listen(process.env.PORT || 3000);
