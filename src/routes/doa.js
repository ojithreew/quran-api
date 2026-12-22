import { Router } from "express";
import doaData from "../../data/doa.json" with { type: "json" };

const router = Router();

router.get("/", (request, response) => {
  return response.json(doaData);
});

router.get("/kategori/:kategori", (request, response) => {
  const doa = doaData.filter(
    (item) =>
      item.category?.toLowerCase() === request.params.kategori.toLowerCase()
  );

  return response.json(doa);
});

router.get("/:slug", (request, response) => {
  const doa = doaData.find(
    (item) => item.slug === request.params.slug
  );

  if (!doa) {
    return response.status(404).json({
      error: "Doa tidak ditemukan."
    });
  }

  return response.json(doa);
});

export default router;