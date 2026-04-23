const express = require("express");
const router = express.Router();
const multer = require("multer");
const Order = require("../models/Order");

// Multer config
const storage = multer.diskStorage({
  destination: "./uploads",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// POST route
router.post(
  "/",
  upload.fields([
    { name: "file", maxCount: 1 },
    { name: "paymentFile", maxCount: 1 }
  ]),
  async (req, res) => {
    try {
      const newOrder = new Order({
        name: req.body.name,
        email: req.body.email,
        service: req.body.service,

        // 👇 IMPORTANT PART
        file: req.files["file"]?.[0]?.filename,
        paymentScreenshot: req.files["paymentFile"]?.[0]?.filename,

        paymentId: req.body.paymentId
      });

      await newOrder.save();

      res.json({ message: "Order saved successfully" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: "Server error" });
    }
  }
);

module.exports = router;