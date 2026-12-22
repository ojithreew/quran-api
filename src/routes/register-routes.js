import ayahsRouter from "./ayahs.routes.js";
import healthRouter from "./health.routes.js";
import homeRouter from "./home.routes.js";
import juzRouter from "./juz.routes.js";
import searchRouter from "./search.routes.js";
import surahsRouter from "./surahs.routes.js";
import doaRouter from "./doa.js";

export function registerRoutes(app) {
  app.use("/", homeRouter);
  app.use("/health", healthRouter);
  app.use("/api/surahs", surahsRouter);
  app.use("/api/juz", juzRouter);
  app.use("/api/ayahs", ayahsRouter);
  app.use("/api/search", searchRouter);
  app.use("/api/doa", doaRouter);
}
