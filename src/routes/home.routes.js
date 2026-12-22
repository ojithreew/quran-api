import { Router } from "express";

const router = Router();
const homeResponse = {
  service: "Quran Data API",
  status: "ready",
  endpoints: [
    { method: "GET", path: "/api/surahs", description: "Daftar surah." },
    {
      method: "GET",
      path: "/api/surahs/:number",
      description: "Detail surah dan ayat-ayatnya.",
    },
    { method: "GET", path: "/api/juz", description: "Daftar juz." },
    {
      method: "GET",
      path: "/api/juz/:number",
      description: "Ayat dalam satu juz.",
    },
    {
      method: "GET",
      path: "/api/ayahs/:globalNumber",
      description: "Ayat berdasarkan nomor global.",
    },
    {
      method: "GET",
      path: "/api/search?q=kata&limit=25",
      description: "Pencarian Arab, transliterasi, dan terjemahan.",
    },
    { method: "GET", path: "/health", description: "Status layanan." },
  ],
};

router.get("/", (_request, response) => response.json(homeResponse));
router.get("/api", (_request, response) => response.json(homeResponse));

export default router;
