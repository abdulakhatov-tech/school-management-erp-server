import path from "path";
import i18next from "i18next";
import Backend from "i18next-fs-backend";
import middleware from "i18next-http-middleware";

const basePath = path.resolve();

i18next
  .use(Backend)
  .use(middleware.LanguageDetector)
  .init({
    backend: {
      loadPath: path.join(
        basePath,
        "public",
        "locale",
        "{{lng}}",
        "translation.json"
      ),
    },
    fallbackLng: "en",
    detection: {
      order: ["header", "querystring", "cookie"],
      caches: ["cookie"],
    },
  });

export default i18next;
