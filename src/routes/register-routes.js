import ayahsRouter from "./ayahs.routes.js";
import healthRouter from "./health.routes.js";
import homeRouter from "./home.routes.js";
import juzRouter from "./juz.routes.js";
import searchRouter from "./search.routes.js";
import surahsRouter from "./surahs.routes.js";
import doaRouter from "./doa.js";
import asmaulhusnaRouter from "./asmaul-husna.js";
import kisahnabiRouter from "./kisahnabi.js";

export function registerRoutes(app) {
  app.use("/", homeRouter);
  app.use("/health", healthRouter);
  app.use("/api/surahs", surahsRouter);
  app.use("/api/juz", juzRouter);
  app.use("/api/ayahs", ayahsRouter);
  app.use("/api/search", searchRouter);
  app.use("/api/doa", doaRouter);
  app.use("/api/asmaul-husna", asmaulhusnaRouter);
  app.use("/api/kisahnabi", kisahnabiRouter);
}
