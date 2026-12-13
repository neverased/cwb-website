# CWB — 20 źródeł inspiracji do audytu interfejsu

13 grudnia 2026 r. porównałem publiczne przykłady z kodem CWB w wersji `9cc7b07`. W Chromium wszystkie 20 wskazanych adresów po ewentualnych przekierowaniach zwróciło HTTP 200. Oglądałem strony, podglądy i nagrania przy szerokości 1366 px. Dla projektów Onda, Folio i MotionSites Studio sprawdziłem też układ przy 390 px. W CTA.gallery porównałem dostarczone przez galerię kadry z komputera i telefonu. Nie zakładałem kont ani nie pobierałem szablonów.

## Trzy rekomendacje dla CWB

1. **Zachować wybraną usługę aż do wysłania zapytania.** Na [stronie specjalizacji](../../src/app/%28frontend%29/services/%5Bslug%5D/page.tsx) górny link przekazuje identyfikator usługi. Końcowe „Or send a brief” w [sekcji kontaktowej](../../src/components/site_shell.tsx) prowadzi do ogólnego formularza. Po lekturze strony audytów oba linki powinny otwierać `/contact/?service=audits` z wybraną opcją „Audits”. Sprawdzić tę samą ścieżkę dla [pozostałych usług](../../src/lib/services.ts). Adres e-mail powinien pozostać dostępny niezależnie od formularza. Zobacz przykłady 14 i 19.
2. **Pokazać, co klient otrzyma.** W [wyborze specjalizacji](../../src/components/service_explorer.tsx) lista rezultatów pojawia się po nagłówku i opisie. Warto sprawdzić krótszy wariant, w którym przy audycie od razu widać rejestr ryzyk i listę priorytetów, a przy przeglądzie architektury mapę systemu. [Zakresy usług](../../src/static/siteContent.ts) pozwalają pokazać przykłady bez przypisywania ich konkretnym klientom. Zobacz przykłady 2, 3 i 9.
3. **Odróżnić usługi w podglądzie linku.** Sześć [stron specjalizacji](../../src/app/%28frontend%29/services/%5Bslug%5D/page.tsx) wskazuje [jedną grafikę Open Graph](../../src/app/services/opengraph-image.tsx) opisującą zbiorczo całą ofertę. Warto przygotować wspólny układ z oryginalnym logo i nazwą konkretnej usługi. Test polega na porównaniu obok siebie małych podglądów linków do audytu i architektury. Wpływ na pozycje w wyszukiwarce pozostaje poza zakresem tego porównania. Zobacz przykład 12.

Punktem odniesienia są [cele witryny](../../PRODUCT.md) i [system Signal](../../DESIGN.md). Grafit, turkus, oryginalne logo i portret Wojciecha pozostają częścią projektu. Poniższe propozycje dotyczą hierarchii informacji, zachowania elementów i treści. Ich wpływu na liczbę zapytań nie zmierzono.

## Wzorce i ograniczenia

### Informacja zwrotna i prezentacja wyniku

1. **[DesignBookmark](https://designbookmark.com/m)** przekierowuje do [Motion](https://designbookmark.com/motion). W podglądzie [Loading to success](https://designbookmark.com/motion/loading-success) przycisk zmienia się we wskaźnik oczekiwania, a potem pokazuje „Sent”. W [formularzu CWB](../../src/components/contact_panel.tsx) zachować czytelne „Sending…” i tekstowy komunikat. Po błędzie klient powinien widzieć, że treść wiadomości została zachowana, również gdy przycisk jest u dołu ekranu.

2. **[Slidshift](https://slidshift.com)** pokazuje w [Four-step stepper](https://slidshift.com/slides/process/process-02/) cztery połączone punkty z krótkimi nazwami i pojedynczym opisem pod każdym. [Proces CWB](../../src/components/process_timeline.tsx) ma już cztery etapy. W wersji skróconej warto wyróżnić nazwę przekazywanego dokumentu i ograniczyć powtarzanie etykiety „Working artifact”. Na telefonie zachować kolejność pionową.

3. **[Shotreel](https://shotreel.app)** pod krótką zapowiedzią wyniku udostępnia [przykład z gotowymi zdjęciami](https://shotreel.app/#try). Obejrzałem widok „Sphere Wall” z wyborem proporcji. Dla audytów odpowiednikiem może być jeden wyraźnie oznaczony, przykładowy wpis rejestru ryzyk z opisem skutku i zalecanym krokiem. Taki przykład może działać jako zwykły tekst w HTML.

4. **[Neat Icons](https://neaticons.com)** zestawia sześć odmian [Clipboard Copy](https://neaticons.com/icons/clipboard-copy) w tej samej siatce. Ikona należy do płatnego zestawu. W publicznym podglądzie widać, jak zmienia się jej czytelność zależnie od grubości linii. Przy „Copy email” w CWB wystarczy prosty symbol obok etykiety. Przy powiększeniu tekstu sprawdzić, czy symbol nie wypycha słów poza przycisk.

5. **[Modulify Templates](https://modulify.ai/templates)** w [Agency & Services](https://modulify.ai/templates?category=agency) wyróżnia bieżącą kategorię w bocznym menu i podpisuje nią wyniki. W [Onda Studio](https://onda-template.modulify.website/) przy 390 px duża grafika spycha tytuł do dolnej połowy ekranu. W CWB utrzymać kolejność z [obecnego wprowadzenia](../../src/components/home_page.tsx), w którym przedstawienie Wojciecha i kontakt poprzedzają kartę na telefonie.

### Oferta i wybór specjalizacji

6. **[Modulify](https://modulify.ai)** umieszcza przykładowe zastosowania bezpośrednio pod polem opisu. [Formularz kontaktowy](https://modulify.ai/contact) pyta dodatkowo m.in. o telefon, kraj i liczbę użytkowników. W [CWB](../../src/components/contact_panel.tsx) wskazówka o celu, przeszkodzie i terminie pojawia się przy adresie e-mail i wewnątrz pustego pola wiadomości. Na telefonie warto umieścić ją tuż pod etykietą pola, aby była widoczna podczas pisania.

7. **[Wedoflow](https://wedoflow.com)** prezentuje [szablon Catania](https://www.wedoflow.com/t/catania). W [działającym podglądzie](https://az-catania.webflow.io/) ciemny przycisk sąsiaduje z podkreślonym odsyłaczem, a zdjęcie zespołu i rząd twarzy zajmują osobne pola. W CWB zachować wyraźną różnicę między kontaktem a poznaniem oferty. Wiarygodność oprzeć na portrecie Wojciecha i [sekcji „Selected collaborations”](../../src/components/selected_work.tsx).

8. **[Landdding](https://landdding.com)** udostępnia w [kategorii Service](https://landdding.com/tag/service) cztery przykłady przed komunikatem o limicie bezpłatnego dostępu. W [1990 Research Labs](https://landdding.com/l/1990-research-labs-lzva9) pierwsze zdanie o problemie klienta jest mocno wyróżnione, a dalsza część opisu wyraźnie przygaszona. W CWB rozpocząć [opis audytu](../../src/lib/service_pages.ts) od decyzji, którą trzeba podjąć. Zakres i rezultat muszą zachować czytelny kontrast.

9. **[Motion](https://motionin.design)** w przykładzie [Folio](https://motionin.design/gallery/folio) zestawia wyróżniony tytuł z odpowiadającym mu obrazem po prawej. Przy 390 px obraz pojawia się pod tytułem. W CWB po wyborze „Architecture” warto pokazać nazwę specjalizacji bezpośrednio przy wyniku, gdy lista potrzeb znika nad ekranem. Pozostawić wybór użytkownikowi i zachować [obsługę bezpośrednich linków](../../src/lib/service_intents.ts).

10. **[Wonderlist](https://wonderlist.design)** w [katalogu portfolio](https://wonderlist.design/c/portfolio) pokazuje miniatury projektów z imieniem i portretem projektanta. Osadzony podgląd [Portfolio 02](https://wonderlist.design/design/portfolio-2) zwrócił błąd 403, więc ocena dotyczy wyłącznie miniatur. W CWB imię, nazwisko i rola powinny pozostać widoczne w tekście także przy niedostępnym WebGL.

### Nawigacja, udostępnianie i ruch

11. **[The Internet Designs](https://theinternetdesigns.com)** pokazuje animowany panel projektów Kubilaya Sapayera. W otwartym folderze „Campaigns” podświetlenie przesuwa się za kursorem między wierszami, a położenie strzałki i wcięcie wskazują rozwiniętą grupę. Obejrzałem nagranie w galerii. [Wpis autora w X](https://x.com/kubilayss/status/2119903375781146759) zwrócił HTTP 403. W CWB po najechaniu na inną specjalizację [aktywny wybór](../../src/components/service_explorer.module.css) powinien pozostać widoczny.

12. **[Godly](https://godly.website)** przekierowuje do [Recent](https://recent.design/?ref=godly). W dziale [OG Images](https://recent.design/og-images) przykład [Paper](https://recent.design/i/hlcf75a-paper) eksponuje sam znak i nazwę, a [Granola](https://recent.design/i/cj8u37m-granola) dodaje krótkie zastosowanie produktu. Dla udostępnianych podstron CWB wybrałbym drugi układ. Odbiorca może wtedy rozpoznać temat przed otwarciem linku.

13. **[Scrolltide](https://scrolltide.co)** pokazuje na nagraniu [KOMA](https://www.scrolltide.co/templates/koma) postacie ustawione na obrotowej platformie. To przykład, w którym oglądanie obiektów jest częścią wyboru produktu. W CWB nie przenosić tej mechaniki na usługi. Wszystkie trzy potrzeby powinny pozostać dostępne bez przeciągania i czekania na obrót.

14. **[CTA.gallery](https://cta.gallery)** w [Wearedirect](https://www.cta.gallery/cta/wearedirect) zestawia pełny adres e-mail z drugim działaniem. Na telefonie adres zajmuje pierwszy wiersz. W końcowym zaproszeniu CWB zachować ten priorytet, a pod adresem umieścić link do formularza z nazwą wybranej usługi. Na wąskim ekranie sprawdzić możliwość zaznaczenia i skopiowania całego adresu.

15. **[Scrolltide Components](https://scrolltide.co/components)** pokazuje w projekcie [Sana Okoro](https://www.scrolltide.co/components#c-okoro) ruchomy identyfikator nałożony na duży portret. Obejrzałem publiczne nagranie. Dostęp do instrukcji generowania komponentu wymaga płatnego planu. [Karta Wojciecha](../../src/components/profile_lanyard.tsx) ma już własne miejsce. Zachować wolną przestrzeń wokół tekstu, nieruchomy portret zastępczy i możliwość zatrzymania ruchu.

### Typografia, stopka i kontakt

16. **[MotionSites](https://motionsites.ai)** w projekcie [Blendy](https://motionsites.ai/design/smoothie-slider) pokazuje duży podgląd wybranego wariantu, a obok miniatury alternatyw. Dla sześciu usług CWB odpowiednikiem są zwięzłe, tekstowe nazwy specjalizacji i jeden opis wyniku. Zmiana wyboru powinna zachować położenie listy, także gdy opisy mają różną długość.

17. **[Fontshare](https://fontshare.com)** w [Pairs](https://fontshare.com/pairs) pozwala porównać nagłówek i akapit na tej samej szerokości. W CWB podobną próbę warto przeprowadzić na najdłuższej nazwie usługi, pierwszym akapicie i adresie e-mail przy 320 px oraz powiększeniu tekstu do 200%. Zachować Space Grotesk w treści i Fira Code w krótkich etykietach.

18. **[Footer](https://footer.design)** pokazuje [Scootch](https://www.footer.design/sites/scootch) z listą pytań obok krótkiego zestawu odsyłaczy oraz [Better Call Quang](https://www.footer.design/sites/better-call-quang) z bezpośrednim adresem pod zaproszeniem. W CWB pytania zostawić przy konkretnej usłudze. Po odpowiedziach zapewnić szybkie przejście do kontaktu, a w stopce utrzymać krótką nawigację.

19. **[MotionSites Studio](https://studio.motionsites.ai)** po otwarciu [Blendy](https://studio.motionsites.ai/explore/smoothie-slider) zachowuje nazwę projektu i kategorię nad polami formularza. Przy 390 px podgląd przechodzi nad pola. W [kontakcie CWB](../../src/app/%28frontend%29/contact/page.tsx) pokazać wybraną specjalizację przy rozpoczęciu formularza i pozwolić ją zmienić. Nie dodawać obowiązkowych załączników.

20. **[60fps](https://60fps.design)** ogranicza pełny dostęp do [filtra Checkmark](https://60fps.design/shots/filter/checkmark), ale publiczne [nagranie Wabi](https://60fps.design/shots/wabi-assistant-icons-shuffle-copy-prompt-interaction) pokazuje tekstowe potwierdzenie kopiowania i możliwość powtórzenia działania. W CWB [„Copy email” ma już komunikat stanu](../../src/components/contact_panel.tsx). Warto sprawdzić również odmowę dostępu do schowka. Adres powinien pozostać widoczny i możliwy do ręcznego skopiowania.
