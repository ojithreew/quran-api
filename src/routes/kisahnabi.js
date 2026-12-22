import { Router } from "express";
import kisahNabiData from "../../data/kisahnabi.json" with { type: "json" };

const router = Router();

router.get("/", (request, response) => {
  return response.json(kisahNabiData);
});

router.get("/cari", (request, response) => {
  const query = request.query.q?.toLowerCase() || "";

  if (!query) {
    return response.json(kisahNabiData);
  }

  const hasil = kisahNabiData.filter(
    (item) =>
      item.title?.toLowerCase().includes(query) ||
      item.summary?.toLowerCase().includes(query) ||
      item.story?.toLowerCase().includes(query) ||
      item.location?.toLowerCase().includes(query)
  );

  return response.json(hasil);
});

router.get("/id/:id", (request, response) => {
  const id = Number(request.params.id);
  const kisah = kisahNabiData.find((item) => item.id === id);

  if (!kisah) {
    return response.status(404).json({
      error: "Kisah nabi tidak ditemukan."
    });
  }

  return response.json(kisah);
});

router.get("/:slug", (request, response) => {
  const kisah = kisahNabiData.find(
    (item) => item.slug === request.params.slug
  );

  if (!kisah) {
    return response.status(404).json({
      error: "Kisah nabi tidak ditemukan."
    });
  }

  return response.json(kisah);
});

export default router;
