import { Router } from "express";
import { quranService } from "../services/quran-service.js";
import { parsePositiveInteger } from "../utils/http.js";

const router = Router();

router.get("/:globalNumber", (request, response, next) => {
  try {
    const globalNumber = parsePositiveInteger(
      request.params.globalNumber,
      6236,
      "Nomor ayat global",
    );
    const ayah = quranService.getAyah(globalNumber);

    if (!ayah) {
      return response.status(404).json({ error: "Ayat tidak ditemukan." });
    }

    return response.json(ayah);
  } catch (error) {
    return next(error);
  }
});

export default router;
