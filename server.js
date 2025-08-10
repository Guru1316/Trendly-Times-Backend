require('dotenv').config();
const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());

const API_KEY = process.env.API_KEY;

app.get("/news", async (req, res) => {
  const {
    q = "technology",
    sortBy = "publishedAt",
    language = "en",
    page = 1,
    pageSize = 50,
    from,
    to,
  } = req.query;

  const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(
    q
  )}&language=${language}&sortBy=${sortBy}&page=${page}&pageSize=${pageSize}${
    from ? `&from=${from}` : ""
  }${to ? `&to=${to}` : ""}&apiKey=${API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch news" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Proxy running on port ${PORT}`));
