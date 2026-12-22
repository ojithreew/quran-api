import { quranRepository } from "../data/quran-repository.js";
import { HttpError, parsePagination } from "../utils/http.js";

export const quranService = Object.freeze({
  listSurahs(query) {
    const surahs = quranRepository.getSurahs();
    const page = parsePagination(query, surahs.length);
    const data = surahs
      .slice(page.offset, page.offset + page.limit)
      .map(({ verses, ...surah }) => surah);

    return { ...page, data };
  },

  getSurah(number) {
    return quranRepository.getSurah(number);
  },

  listJuz() {
    const juz = quranRepository.getJuz();

    return {
      total: juz.length,
      data: juz.map(({ verses, ...item }) => ({
        ...item,
        verse_count: verses.length,
      })),
    };
  },

  getJuz(number) {
    return quranRepository.getJuzByNumber(number);
  },

  getAyah(globalNumber) {
    return quranRepository.getAyah(globalNumber);
  },

  search(query, requestedLimit) {
    const normalizedQuery = query.trim();

    if (normalizedQuery.length < 2 || normalizedQuery.length > 100) {
      throw new HttpError(400, "Parameter q wajib berisi 2–100 karakter.");
    }

    const limit = requestedLimit === undefined ? 25 : Number(requestedLimit);

    if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
      throw new HttpError(400, "limit harus bilangan bulat antara 1 dan 100.");
    }

    const matches = quranRepository.searchAyahs(normalizedQuery);

    return {
      query: normalizedQuery,
      total: matches.length,
      data: matches.slice(0, limit),
    };
  },
});
