// JSON-LD: jedna Person pro celý web, ostatní stránky na ni odkazují přes @id
import config from "@/config/config.json";
import social from "@/config/social.json";

export const SITE_URL = config.site.base_url;
export const PERSON_ID = `${SITE_URL}/#person`;

export const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: config.metadata.meta_author,
  url: `${SITE_URL}/`,
  sameAs: ["linkedin", "github"].map(
    (name) => social.main.find((s) => s.name === name)!.link,
  ),
};
