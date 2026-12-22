import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const dataDirectory = path.resolve(currentDirectory, "../../data");

function readJsonFiles(directory, pattern) {
  return fs
    .readdirSync(directory)
    .filter((fileName) => pattern.test(fileName))
    .sort((left, right) =>
      left.localeCompare(right, undefined, { numeric: true }),
    )
    .map((fileName) => {
      const filePath = path.join(directory, fileName);
      return JSON.parse(fs.readFileSync(filePath, "utf8"));
    });
}

const surahs = readJsonFiles(
  path.join(dataDirectory, "surahs"),
  /^\d{3}-.+\.json$/,
);
const juz = readJsonFiles(path.join(dataDirectory, "juz"), /^\d{2}\.json$/);

const surahsByNumber = new Map(surahs.map((surah) => [surah.number, surah]));
const juzByNumber = new Map(juz.map((item) => [item.juz, item]));
const ayahs = surahs.flatMap((surah) =>
  surah.verses.map((ayah) => ({
    ...ayah,
    surah: {
      number: surah.number,
      name: surah.name,
      name_arabic: surah.name_arabic,
    },
  })),
);
const ayahsByGlobalNumber = new Map(
  ayahs.map((ayah) => [ayah.global_number, ayah]),
);

export const quranRepository = Object.freeze({
  getSurahs: () => surahs,
  getSurah: (number) => surahsByNumber.get(number) ?? null,
  getJuz: () => juz,
  getJuzByNumber: (number) => juzByNumber.get(number) ?? null,
  getAyah: (globalNumber) => ayahsByGlobalNumber.get(globalNumber) ?? null,
  searchAyahs: (query) => {
    const normalizedQuery = query.toLocaleLowerCase("id");

    return ayahs.filter((ayah) =>
      [ayah.arabic, ayah.transliteration, ayah.translation?.id].some(
        (text) =>
          typeof text === "string" &&
          text.toLocaleLowerCase("id").includes(normalizedQuery),
      ),
    );
  },
});
