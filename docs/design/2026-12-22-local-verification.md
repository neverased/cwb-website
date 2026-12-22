# CWB — lokalna weryfikacja przebudowy

22 grudnia 2026. Punktem odniesienia był commit `5834c2b` i [plan WWW](2026-12-22-plan-www.md). Środowisko testowe to Docker Desktop, projekt `cwbpreview22`, lokalny PostgreSQL i aplikacja Next.js zbudowana w trybie standalone. Podgląd działa pod adresem [127.0.0.1:3100](http://127.0.0.1:3100/). SMTP jest wyłączone. Produkcja, konta zewnętrzne i LinkedIn pozostały bez zmian.

## Sprawdzone lokalnie

| Zakres | Wynik |
| --- | --- |
| Kod i pakowanie | Node 26.15.1 i pnpm 12.30.1 na hoście. Lint, TypeScript, pnpm test, git diff --check i kompilacja w Dockerze przeszły. |
| Publiczne ścieżki | pnpm test:site:browser przeszedł w Chromium 161, WebKit 27.2 i Firefox 162. Sprawdzono osiem usług, wybór i powrót, odświeżenie, fragmenty z wyłączonym JS, obsługę klawiaturą, ograniczenie ruchu oraz awarię wizytówki. |
| Kontakt | Sprawdzono bezpośredni e-mail, walidację, ponawianie, zachowanie danych i przechwycone wysłanie testowe. Przeszły też testy bezpieczeństwa i lokalnego TLS. Dostarczalność prawdziwej poczty pozostaje poza zakresem. |
| Układ | Chromium i WebKit, szerokości 320, 375, 390, 768, 1024 i 1440 px, 21 tras na każdej szerokości. Nie wykryto błędów HTTP, wyjątków strony ani poziomego przepełnienia dokumentu. Przy 320 × 640 przycisk kończył się na 632 px, przy 375 × 667 na 644 px i przy 390 × 844 na 758 px. |
| Dostępność | axe-core w Chromium przy 390 i 1440 px, po 21 tras, reguły WCAG 2.0 i 2.1 A/AA. Brak automatycznie wykrytych naruszeń. Nie jest to pełny audyt dostępności. |
| SEO | Po przywróceniu oryginału Jellyfina zweryfikowano 21 stron mapy, 29 adresów wewnętrznych i 32 grafiki. Lista 7 wpisów w Notes odpowiada mapie witryny. |
| Payload i wyceny | Testy CMS, przeglądarkowy test edytora, testy domenowe, PDF i integracyjne wycen przeszły na lokalnych danych. |

## Decyzje redakcyjne

- Zachowano angielski. Profile i pełny katalog prowadzą do dodatkowych usług. Przykład showroom jest dostępny przez rozwijany element oraz dotychczasowy fragment adresu.
- Wpis o przejęciu systemu kończy się trzema przykładami przypisania odpowiedzialności w akapitach, aby zachować czytelność na telefonie w obecnym edytorze Payload.
- Na stronie głównej trzy projekty mają wspólny układ. Human Group opisuje zakres kontraktu. Dane efectivo dotyczą nakładu pracy zespołu. Treść wymaga zatwierdzenia przed publicznym wykorzystaniem.
- Lokalny CMS zawiera sześć nowych artykułów i oryginalny wpis o Jellyfinie. Skrypt tworzy tylko brakujące wpisy. Wdrożenie kodu nie przeniesie ich na produkcję.

## Poza zakresem lokalnego testu

Fizyczne telefony, test z potencjalnymi klientami, indeksacja przez wyszukiwarki, liczba zapytań i ocena konwersji po uruchomieniu wymagają oddzielnej weryfikacji. Nie dodano zewnętrznego śledzenia. Zdarzenia wyboru usługi i przyjęcia formularza pozostają lokalne w przeglądarce.

## Standards

Przegląd od `5834c2b` do `0cf33ed` wykazał dwa odstępstwa od wytycznych i jedno powtórzenie wymagające oceny.

- Link do wsparcia technicznego w akapicie na stronie głównej miał wysokość 44 px i mniejszy krój pisma. Przywrócono styl tekstu wiersza zgodnie z DESIGN.md.
- Opisy usług, grup i wyborów strony głównej przeniesiono do siteContent.ts. Adresy i rozwiązywanie wyboru pozostały w modułach nawigacji.
- Profil i przykłady korzystają ze wspólnej kolejności usług.

Dwa odtworzone problemy funkcjonalne zostały naprawione w `7b6a5c2`. Odnośnik Selected work usuwał zapytanie adresu i wybraną usługę. W mobilnym WebKit utrata fokusu przed kliknięciem zamykała menu. Test sprawdza zachowanie parametrów, Escape, przywrócenie fokusu, wyjście z menu i kliknięcie poza nim. Osobno sprawdzono dotykiem pięć pozycji menu w Chromium i WebKit.

## Spec

Przegląd planu wykazał pięć obszarów do sprawdzenia.

- Na stronie AI opisano sposób oceny trafności wyszukiwania oraz udziału twierdzeń popartych znalezionym tekstem.
- Rezultaty i warunki oceny poprzedzają opis narzędzi na stronach QA, DevOps i AI.
- Zachowano dwie opisane wyżej decyzje redakcyjne dotyczące układu Human Group i formy przykładu odpowiedzialności.
- Lokalna instalacja nie dostarcza historycznych danych o rozmowach B2B. Pomiar efektu biznesowego oraz badanie z odbiorcami pozostają otwarte.

## Odtworzenie archiwum

Lokalny adres Jellyfina początkowo zwracał 404. Import z publicznego API Payload przywrócił datę 17 września 2026 r., tytuł, opis, slug i wszystkie 58 bloków treści. Porównano całe pole content z oryginałem. Kolejne uruchomienie pominęło istniejący wpis. Skrypt nie kopiuje kont, danych dostępowych ani historii wersji. Na stronie głównej i profilu pozostały trzy wybrane publikacje. Artykuł jest osiągalny z Notes i podstrony multimediów.

Przeszły lokalne zestawy pnpm test, test:site:browser, test:seo:http, test:cms, test:cms:browser, test:quotes, test:quotes:integration z opcją --browser, test:security i test:security:tls. Test ścieżki profilu Windows został automatycznie pominięty na macOS. Nie uruchamiano zdalnego CI.
