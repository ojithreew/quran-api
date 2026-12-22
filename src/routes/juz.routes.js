import { Router } from "express";
import { quranService } from "../services/quran-service.js";
import { parsePositiveInteger } from "../utils/http.js";

const router = Router();

router.get("/", (_request, response) => {
  response.json(quranService.listJuz());
});

router.get("/:number", (request, response, next) => {
  try {
    const number = parsePositiveInteger(request.params.number, 30, "Nomor juz");
    const juz = quranService.getJuz(number);

    if (!juz) {
      return response.status(404).json({ error: "Juz tidak ditemukan." });
    }

    return response.json(juz);
  } catch (error) {
    return next(error);
  }
});

export default router;
