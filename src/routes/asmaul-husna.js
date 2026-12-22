import { Router } from "express";
import asmaulHusnaData from "../../data/asmaul_husna.json" with { type: "json" };

const router = Router();

router.get("/", (request, response) => {
  return response.json(asmaulHusnaData);
});

router.get("/cari", (request, response) => {
  const query = request.query.q?.toLowerCase() || "";

  if (!query) {
    return response.json(asmaulHusnaData);
  }

  const hasil = asmaulHusnaData.filter(
    (item) =>
      item.title?.toLowerCase().includes(query) ||
      item.latin?.toLowerCase().includes(query) ||
      item.translation?.toLowerCase().includes(query)
  );

  return response.json(hasil);
});

router.get("/id/:id", (request, response) => {
  const id = Number(request.params.id);
  const asmaulHusna = asmaulHusnaData.find((item) => item.id === id);

  if (!asmaulHusna) {
    return response.status(404).json({
      error: "Asmaul Husna tidak ditemukan."
    });
  }

  return response.json(asmaulHusna);
});

router.get("/:slug", (request, response) => {
  const asmaulHusna = asmaulHusnaData.find(
    (item) => item.slug === request.params.slug
  );

  if (!asmaulHusna) {
    return response.status(404).json({
      error: "Asmaul Husna tidak ditemukan."
    });
  }

  return response.json(asmaulHusna);
});

export default router;
