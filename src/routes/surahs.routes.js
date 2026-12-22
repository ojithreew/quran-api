import { Router } from "express";
import { quranService } from "../services/quran-service.js";
import { parsePositiveInteger } from "../utils/http.js";

const router = Router();

router.get("/", (request, response, next) => {
  try {
    response.json(quranService.listSurahs(request.query));
  } catch (error) {
    next(error);
  }
});

router.get("/:number", (request, response, next) => {
  try {
    const number = parsePositiveInteger(
      request.params.number,
      114,
      "Nomor surah",
    );
    const surah = quranService.getSurah(number);

    if (!surah) {
      return response.status(404).json({ error: "Surah tidak ditemukan." });
    }

    return response.json(surah);
  } catch (error) {
    return next(error);
  }
});

export default router;
