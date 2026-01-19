const express = require("express");
const router = express.Router();

router.post("/verify-pin", (req, res) => {
  const pin = req.body.pin;
  if (pin === process.env.ADMIN_PASSWORD) {
    res.json({ success: true });
  } else {
    res.status(401).json({ success: false, message: "Invalid PIN" });
  }
});

module.exports = router;
