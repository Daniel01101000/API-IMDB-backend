import express from "express";
import fetch from "node-fetch";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Variables
const API_KEY = process.env.TMDB_API_KEY;
console.log("API KEY:", API_KEY);
const BASE_URL = "https://api.themoviedb.org/3";

/* ===========================
   Helper
=========================== */
const fetchFromTMDB = async (endpoint, params = "") => {
  const url = `${BASE_URL}${endpoint}?api_key=${API_KEY}&language=es-ES${params}`;

  const res = await fetch(url);

  if (!res.ok) {
    throw new Error(`TMDB Error: ${res.status}`);
  }

  return res.json();
};

/* ===========================
   ROUTES
=========================== */

// 🟣 Movies

app.get("/movies/popular", async (req, res) => {
  try {
    const page = req.query.page || 1;
    const data = await fetchFromTMDB("/movie/popular", `&page=${page}`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/movies/top-rated", async (req, res) => {
  try {
    const page = req.query.page || 1;
    const data = await fetchFromTMDB("/movie/top_rated", `&page=${page}`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/movies/:id/videos", async (req, res) => {
  try {
    const data = await fetchFromTMDB(`/movie/${req.params.id}/videos`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🟡 Celebrities

app.get("/celebrities/popular", async (req, res) => {
  try {
    const page = req.query.page || 1;
    const data = await fetchFromTMDB("/person/popular", `&page=${page}`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/celebrities/:id", async (req, res) => {
  try {
    const data = await fetchFromTMDB(`/person/${req.params.id}`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/celebrities/:id/movies", async (req, res) => {
  try {
    const data = await fetchFromTMDB(`/person/${req.params.id}/movie_credits`);
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🔵 Search

app.get("/search", async (req, res) => {
  try {
    const query = req.query.q;
    const page = req.query.page || 1;

    if (!query) {
      return res.status(400).json({ error: "Query requerida" });
    }

    const data = await fetchFromTMDB(
      "/search/movie",
      `&query=${encodeURIComponent(query)}&page=${page}`
    );

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* ===========================
   SERVER
=========================== */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});