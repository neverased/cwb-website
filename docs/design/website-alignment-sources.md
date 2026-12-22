# Zmiana profilu oferty CWB — zależności techniczne

Analiza statyczna kodu przy HEAD `5834c2b`. Numery linii odnoszą się do tego stanu. Poniższe testy są planem weryfikacji.

## Adresy i zakres usług

Proponuję zachować `/services/technical-audits/`, `/services/ai-llm-engineering/` i `/services/fractional-cto/` jako punkty wejścia dla audytów, AI/RAG i przywództwa technicznego. Automatyzacja QA i CI/CD nie mają własnych identyfikatorów. Osobne strony wymagają rozszerzenia katalogu, mapy adresów, grup usług i opisów szczegółowych. Źródła w `src/static/siteContent.ts:1–80`, `src/lib/services.ts:1–21`, `src/lib/service_intents.ts:11–54` i `src/lib/service_pages.ts:20–212`.

**Nie przypisywać identyfikatora `multimedia` do QA.** Artykuł o Jellyfin prowadzi do konsultacji multimedialnych. Na czas zmiany priorytetów proponuję zachować `/services/multimedia-consulting/` dla czytelników artykułu, o ile usługa pozostaje dostępna. Przy wycofaniu oferty trzeba zmienić odnośniki i ustalić los starego URL. Brak wpisu w katalogu stron prowadzi do 404. Zob. `src/lib/jellyfin_note.ts:8`, `src/components/post_content.tsx:61–113`, `src/components/featured_note.tsx:71`, `src/lib/work_examples.ts:40–47` i `src/app/(frontend)/services/[slug]/page.tsx:35–53`.

## Kontakt i widoczność w wyszukiwarkach

- Formularz przyjmuje identyfikator, np. `/contact/?service=audits`. Sprawdzić wybór usługi, link powrotny, pole `scope` i zdarzenie `brief_accepted`. Zachować bezpośredni e-mail oraz ochronę antyspamową. Zob. `src/lib/services.ts:9–10`, `src/app/(frontend)/contact/page.tsx:67–94`, `src/components/contact_panel.tsx:287,372–379`, `src/lib/contact.ts:508–620` i `scripts/contact-browser-regression.ts:190–214`.
- Zmienić także tekst na stronie głównej, metadane, dane strukturalne osoby i oferty oraz podglądy udostępniania. Wzmianki o multimediach występują w `src/components/home_page.tsx:68`, `src/app/(frontend)/page.tsx:32–51`, `src/app/(frontend)/profile/page.tsx:37`, `src/lib/seo.ts:9–15,39–41,234–245`, `src/app/opengraph-image/route.ts:7–9` oraz `src/app/contact/opengraph-image.tsx:13`.
- Porównać adresy kanoniczne i JSON-LD z mapą witryny. Strona szczegółowa korzysta z `servicePath`, a mapa generuje adresy z `servicePages` i osobno pobiera wpisy CMS. Zob. `src/app/(frontend)/services/[slug]/page.tsx:35–83` i `src/app/sitemap.ts:9–27`.

## Weryfikacja po wdrożeniu zmian w kodzie

Najpierw uruchomić `pnpm test:services` i `pnpm test:seo`. Na lokalnym stosie sprawdzić `pnpm test:seo:http`, `pnpm test:site:browser` i `pnpm test:contact` (`package.json:13–16,27`). Zachować przypadki wejścia ze starego linku i z artykułu. Obecne oczekiwania zapisano w `scripts/service-pages-regression.ts:12`, `scripts/service-intents-regression.ts:15`, `scripts/notes-ux-regression.ts:95–124`, `scripts/seo-http-regression.ts:270–294`, `scripts/site-browser-regression.ts:172–188,390` i `scripts/contact-browser-regression.ts:233–257`.
