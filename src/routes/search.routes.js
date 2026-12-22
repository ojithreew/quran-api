import { Router } from "express";
import { quranService } from "../services/quran-service.js";
import { HttpError } from "../utils/http.js";

const router = Router();

router.get("/", (request, response, next) => {
  try {
    if (typeof request.query.q !== "string") {
      throw new HttpError(400, "Parameter q wajib berisi 2–100 karakter.");
    }

    response.json(quranService.search(request.query.q, request.query.limit));
  } catch (error) {
    next(error);
  }
});

export default router;
