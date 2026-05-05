const express = require("express");
const cors = require("cors");
require("dotenv").config();
const mongoose = require("mongoose");

const app = express();

// 🔐 Middleware
app.use(cors());
app.use(express.json());

// 🗄 MongoDB Connection (ONLY ONCE)
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("✅ MongoDB Connected"))
.catch(err => console.log("❌ DB Error:", err));

// 📰 News Schema
const NewsSchema = new mongoose.Schema({
title: String,
desc: String,
image: String,
createdAt: {
type: Date,
default: Date.now
}
});

const News = mongoose.model("News", NewsSchema);

//////////////////////////////
// 📰 GET ALL NEWS
//////////////////////////////
app.get("/api/news", async (req, res) => {
const news = await News.find().sort({ createdAt: -1 });
res.json(news);
});

//////////////////////////////
// ➕ ADD NEWS
//////////////////////////////
app.post("/api/news", async (req, res) => {
try {
const news = new News(req.body);
await news.save();
res.json(news);
} catch (err) {
res.status(500).json({ error: "Error adding news" });
}
});

//////////////////////////////
// ✏ UPDATE NEWS
//////////////////////////////
app.put("/api/news/:id", async (req, res) => {
try {
const updated = await News.findByIdAndUpdate(
req.params.id,
req.body,
{ new: true }
);
res.json(updated);
} catch (err) {
res.status(500).json({ error: "Error updating news" });
}
});

//////////////////////////////
// 🗑 DELETE NEWS
//////////////////////////////
app.delete("/api/news/:id", async (req, res) => {
try {
await News.findByIdAndDelete(req.params.id);
res.json({ message: "Deleted successfully" });
} catch (err) {
res.status(500).json({ error: "Error deleting news" });
}
});

//////////////////////////////
// 🚀 START SERVER
//////////////////////////////
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log("🚀 Server running on port " + PORT);
});