# CLAUDE.md - Deutsch lernen

Statyczna platforma do nauki niemieckiego z wyjaśnieniami w języku ucznia. Bez backendu,
bez build stepu, bez ani jednej zależności w czasie działania — kroje pisma też leżą
w repozytorium (`assets/fonts/`), więc strona nie odpytuje żadnej cudzej domeny.

Niemiecki (standardowy, `de-DE`) jest zawsze językiem **uczonym**. Językiem **wyjaśnień** jest
włoski, angielski, hiszpański, francuski, polski albo rosyjski (`it`, `en`, `es`, `fr`, `pl`, `ru`;
`en` = odmiana amerykańska, locale `en-US`) i uczeń go wybiera; `settings.lang` trzyma wybór.
Domyślny jest `it`, i `it` jest też wzorcem, do którego `parity.mjs` porównuje pozostałe
nakładki, a `validate.mjs` bez argumentu waliduje właśnie jego. Języka `de` wśród wyjaśnień
nie ma: niemiecki to język kursu, nie język objaśnień.

Repozytorium jest rozwidleniem (fork) kursu włoskiego, `versione-statica`, które zachowuje jego
silnik. Część nazw wewnętrznych została włoska celowo, zob. „Pola `it*` niosą język uczony".

## Zasady techniczne projektu

- **Skrypty klasyczne, nie moduły ES.** Cała aplikacja musi działać także z `file://`. Moduły ES
  i `fetch()` są tam blokowane przez CORS — dlatego dane są plikami `.js` przypisującymi do globali,
  a nie JSON-em pobieranym przez `fetch`.
- **Zero zależności runtime.** Żadnego frameworka, bundlera ani polyfilli. Wszystko w czystym ES5+
  zgodnym z przeglądarkami od 2020.
- **Dane oddzielone od silnika.** Pliki w `data/` zawierają wyłącznie treść. Logika renderowania
  siedzi w `assets/js/` i nie wie nic o konkretnych lekcjach.
- **Dane w dwóch warstwach.** `data/core/<plik>.js` to warstwa neutralna językowo, a
  `data/i18n/<lang>/<plik>.js` to teksty w języku ucznia. Ta sama nazwa pliku po obu stronach.
  Włoskie zdanie istnieje **w jednym miejscu**, więc nazwy nagrań (liczone z jego treści)
  nie mogą się rozjechać między językami. Nowy język = jeden katalog `data/i18n/<lang>/`,
  bez kopiowania kursu.
- **Leniwe ładowanie poziomów.** `Core.loadLevelData(code, cb)` wstrzykuje `<script>` najpierw
  dla warstwy neutralnej, potem dla tekstów, i dopiero wtedy woła `LINGUAI.applyStrings(lang)`.
  Nowy poziom = wpis w `data/core/curriculum-index.js` z tablicą `dataFiles` (same nazwy plików,
  bez katalogu).
- **Jeden plik, jedna odpowiedzialność, jeden globalny.** Każdy plik w `assets/js/` przypisuje
  jeden obiekt do `window` i czyta cudze przez `global.<Nazwa>`. Kolejność w `index.html` JEST
  deklaracją zależności: plik czytający cudzy globalny przy wykonaniu modułu (a nie dopiero
  w środku funkcji) musi stać po nim. Ta sama kolejność jest powtórzona w `sw.js` (PRECACHE)
  i w stałych `CORE` / `VERBS` / `LEMMA` / `LLM` w `tests/unit/_harness.mjs` — trzy miejsca, jedna prawda.

### Mapa silnika

Kto od kogo zależy, w kolejności wczytywania. Strzałka idzie w jedną stronę: `store` nie wie
nic o `srs`, `srs` nie wie nic o postępach lekcji.

| Plik | Globalny | Co trzyma |
|---|---|---|
| `text.js` | `Txt` | porównywanie tekstu: normalizacja, Levenshtein, ocena odpowiedzi otwartej |
| `notice.js` | `Notice` | komunikaty na ekranie: znikające i te, które zostają do zamknięcia |
| `store.js` | `Store` | `state`, zapis do localStorage, potarcie przy pełnej pamięci, migracje, import |
| `registry.js` | `Registry` | struktura kursu i dociąganie plików poziomu przez `<script>` |
| `srs.js` | `Srs` | talia powtórek: FSRS na słownictwie, SM-2 dla quaderno błędów |
| `core.js` | `Core` | postępy ucznia (lekcje, passa, XP, kopia zapasowa) **oraz fasada całego silnika** |

`Core` wystawia dalej wszystko z tabeli pod dotychczasowymi nazwami (`Core.norm`, `Core.save`,
`Core.addCard`, `Core.getLesson`…), bo woła je kilkanaście widoków. Nowy kod może iść wprost do
modułu; stary nie musi się zmieniać. To jest fasada, nie warstwa: nie ma tam logiki.

Ta sama zasada niżej: `verbs-data.js` (tabele niemieckiego) przed `verbs.js` (algorytm);
`recordings.js` (który plik mp3 dla którego zdania) przed `audio.js` (kaskada nagranie →
synteza → cisza); `i18n.js` (napisy interfejsu) obok `i18n-merge.js` (doklejanie tekstów
ucznia do treści kursu); `router.js` (adres, wybór widoku, `Views.onLeave`) przed `app.js`
(pasek, motyw, przełącznik języka, start); `exercises.js` (dyspozytor + wspólne kawałki)
przed `exercises-choice/text/voice.js` (czternaście typów, wołają `Ex.register`);
`views.js` (skorupa i `Views.shell`) przed kilkunastoma `views-*.js`, po jednym na ekran;
`pwa-rules.js` (trzy decyzje o zapowiedzi nowej wersji, czyste funkcje) przed `pwa.js`
(rejestracja, nasłuchy, komunikat, przeładowanie); `retention-rules.js` (trzy decyzje
o powrotach: kiedy pytać o trwałą pamięć, kiedy proponować instalację, jaka liczba na
ikonie) i `ics.js` (plik dla kalendarza, czysta funkcja napisu) przed `retention.js`
(zgoda przeglądarki, licznik, `beforeinstallprompt`, pobranie).

Tą samą granicą idzie drugi sędzia odpowiedzi otwartych: `llm-providers.js` (tabela
czterech dostawców, cztery czyste funkcje na każdego), `llm-prompts.js` (o co pytamy model)
i `llm-rules.js` (kolejka, odczyt werdyktu, **clamp**) przed `llm-net.js` (żądanie, zegar
na nim i przechodzenie do następnego dostawcy) i `llm.js` (trzy wejścia: `judge`, `review`,
`test`, `reportProduction`, oraz bramki, które ich pilnują) —
plus `llm-keys.js`, który trzyma klucze API w **osobnym** pojemniku `linguai.llm.v1`, poza
stanem: `Store.exportState()` serializuje cały stan do pliku kopii zapasowej, a poświadczenie
płatne przez ucznia nie ma prawa tam trafić. Nazwa `Keys` jest zajęta przez `keys.js`.

Podział na `llm-prompts.js` i `llm-rules.js` idzie za **tempem zmian**, nie za wielkością:
to, o co pytamy, zmienia się z powodów dydaktycznych (opinia jest zbyt ogólna, model za
często odmawia, jeden język brzmi źle), a to, jak traktujemy odpowiedź — z inżynierskich.
Dwa tempa w jednym pliku to sposób, w jaki plik rośnie poza granicę, za którą nikt go już
nie czyta przed edycją.

W `llm-prompts.js` siedzą **dwie instrukcje ułożone w przeciwne strony**, i to jest treść
tego pliku. Sędzia odpowiada na pytanie zamknięte i ma odmawiać w razie wątpliwości, bo
zdanie błędne przyjęte za dobre uczeń potem ćwiczy. Czytelnik wypracowania nie zmienia
żadnego wyniku, więc ostrożność nic tam nie kupuje: ma być konkretny i cytować, bo
grzeczny ogólnik („uważaj na czasy") to opinia, która kosztuje pieniądze i nie uczy niczego.

`clamp` w `llm-rules.js` jest tu rzeczą, której nie wolno rozluźnić: model pytany jest
**wyłącznie** o odpowiedź już odrzuconą lokalnie, a jego zdanie wchodzi przez `ok || promote`.
Nie istnieje ścieżka, w której model zamienia zaakceptowaną odpowiedź na odrzuconą — i jest to
własność kodu, nie promptu, więc przeżywa model, który kłamie, i podmianę dostawcy. Bez klucza,
bez zgody albo z `file://` kurs zachowuje się dokładnie tak jak wcześniej: `Llm.available()`
milczy, a `judge()` oddaje `null`.

Tą samą granicą idzie sesja „pięć minut": `flash-rules.js` (globalna `FlashRules`: kiedy
sesja się kończy, ile czasu zostało) i `flash-run.js` (kolejka, ocena prawdziwej karty przez
`Core.gradeCard`, powód końca), `flash-modes.js` (globalna `FlashModes`: rodzajniki,
dystraktory, wybór trybu) i `flash-cards.js` (karty, po jednej na tryb) przed
`views-flash.js` (zegar, wybór trybu, podsumowanie). Granica
sprawdza się **po** odpowiedzi, nigdy zamiast niej: karta otwarta w chwili dzwonka zostaje
uczniowi i jej odpowiedź się liczy. To te same karty co w Powtórkach, nie druga talia:
druga talia dałaby jednemu słowu dwa harmonogramy.

Gdy nic nie czeka na powtórkę, sesję wypełnia **rezerwa**: słowa z zaliczonych lekcji (albo z
pierwszej jednostki, albo z jednostki wybranej w adresie `#/cinque?unit=`), najwyżej
`NEW_PER_DAY` (10) nowych dziennie. Nowe słowo trafia do talii dopiero przy pierwszej
odpowiedzi, nigdy przy budowaniu kolejki: słowo pokazane i porzucone nie zawyża licznika
powtórek. Poziom lekcji czyta się z prefiksu jej id (`a1-u01-l1`), i dlatego `validate.mjs`
odrzuca lekcję, której prefiks nie zgadza się z poziomem.

Jedna karta, kilka sposobów pytania. Tryb wybiera `FlashModes.pickMode` ze stabilności FSRS:
karta jeszcze nieutrwalona jest **rozpoznawana** (wybór spośród czterech albo odwrócenie),
karta trzymająca się od 21 dni jest **produkowana** (wpisanie albo odwrócenie), a nowe słowo
zawsze przychodzi odwrócone. Dystraktory mają ten sam rodzajnik i pochodzą najpierw z tej
samej lekcji, bo „un gatto / una casa" rozstrzyga sam rodzajnik. Trafny wybór idzie do FSRS
jako 3, nie 4: wybór jest łatwiejszy od przypomnienia, a ocena „dobrze" wydłużyłaby odstęp
ponad to, co uczeń umie napisać. Tryb inny niż wpisanie trafia do dziennika powtórek jako
pole `m`, bo powtórek rozpoznania i przypomnienia nie da się potem rozdzielić.

Słowo z nagraniem może przyjść **ze słuchu**: rozpoznawane (`listen-choice`, opcje nadal pisane
po niemiecku) albo dyktowane (`listen-write`). Tylko z nagraniem i tylko gdy uczeń nie wybrał w
Ustawieniach głosu systemowego (`FlashModes.audioAvailable`): karta ze słuchu czytana przez
espeak uczy złych dźwięków, a wybór ucznia nie jest tu po cichu nadpisywany. W pytaniu nie ma
niemieckiego ani w tekście, ani w atrybucie, a przycisk „posłuchaj jeszcze raz" zostaje, bo
przeglądarka może odmówić odtworzenia przed pierwszym dotknięciem strony.

Tą samą granicą idzie swobodna rozmowa: `chat-rules.js` (globalna `ChatRules`: sufit tur,
potarcie historii, odczyt repliki i korekty — same czyste funkcje) i `chat-run.js` (przebieg
jednej sceny) przed `views-chat.js` (bąbelki, pole, licznik).

**Swobodna rozmowa to nie jest piętnasta scena z `conversations.js`**, i różnice są
projektem, nie przypadkiem. Tam każdą kwestię napisał człowiek, więc scena wie, co jest
poprawną odpowiedzią, zatrzymuje się na błędzie i mówi nagraniem. Tutaj nie ma poprawnej
odpowiedzi, więc nic się nie zatrzymuje: korekta przychodzi **obok** repliki, a nie zamiast
niej. Rozmowa nic nie punktuje — ani XP, ani passy, ani fiszki, ani lekcji — i właśnie
dlatego nie potrzebuje odpowiednika `clamp`: nie ma werdyktu, który trzeba by ograniczać.
Nie ma też nagrań i mieć nie może, bo zdania rozmówcy powstają w czasie rozmowy i nie leżą
w `data/core/`: czyta je synteza systemowa, i ekran to mówi.

Trzy rzeczy, które kosztują ucznia pieniądze i dlatego są widoczne od pierwszej kwestii:
sufit tur (`MAX_TUR`), licznik pozostałych tur na ekranie, i **osobny budżet sesji**
(`MAX_CHAT_PER_SESSION` w `llm.js`). Ostatnie jest ważniejsze, niż wygląda: sędzia
odpowiedzi jest funkcją, której kurs nie może stracić, a dwunastoturowa rozmowa na wspólnym
suficie zjadłaby go po cichu — uczeń zobaczyłby to dopiero wtedy, gdy ćwiczenie przestałoby
być promowane, bez niczego na ekranie, co łączyłoby jedno z drugim.

Historia turów wędruje do dostawcy jako **trzecie pole promptu** (`history`), a `llm-providers.js`
tłumaczy ją na TRZY dialekty, nie cztery: OpenAI i Groq dzielą jeden. Bez historii ciało
żądania wychodzi bajt w bajt takie, jak wychodziło — i to jest warunek, którego pilnuje test,
bo przez te same funkcje idzie sędzia. Tura o nieznanej roli jest **wyrzucana**, nie
przemianowywana: mapowanie zamieniłoby ją w wypowiedź rozmówcy, czyli włożyłoby mu w usta
zdanie, którego nie powiedział.

Ta sama zasada dotyczy dwóch ekranów, na których przebieg jest czymś więcej niż rysowaniem:
`talk-run.js` (rozmowa: rozwidlenia, wynik, powrót na ostatni wybór) przed `views-talk.js`,
a `cils-run.js` (podejście do egzaminu: kolejność sekcji, siatka odpowiedzi, wpis do
historii) przed `views-cils.js`. Widok w obu wypadkach rysuje i podpina zdarzenia; nie
trzyma stanu.

Egzamin ma jeszcze trzecią warstwę, bo jego markup jest decyzją, a nie ozdobą:
`cils-html.js` (globalna `CilsHtml`, same funkcje dane -> napis) przed `views-cils.js`.
Tam siedzi siatka odpowiedzi: `name` radia wspólny dla jednego pytania i różny dla dwóch,
`data-p`/`data-i` zgodne z siatką `cils-run.js`, numerowanie luk w cloze, brak przycisku
nagrywania bez mikrofonu. Każda z tych rzeczy psuje się cicho (uczeń widzi skutek na
wyniku, nie na ekranie) i każda sprawdza się jednym assertem w `node:test`.

### Produkcje egzaminacyjne: model czyta, ale nie ocenia

Symulator egzaminu to **nieoficjalna symulacja w stylu Goethe-Zertifikat B1**: cztery moduły
w kolejności Goethe (Lesen 65 min / 5 Teile, Hören 40 / 4, Schreiben 60 / 3, Sprechen 15 / 3),
dwa pełne Modelltesty w `data/core/cils.js`. Format jest danymi, nie kodem: `CILS_FORMATO`
deklaruje kolejność, czasy, liczbę Teile, próg 60% i to, które moduły się punktuje, a
`Cils.conforme` sprawdza każdą symulację względem niego (test tego wymaga). Na ekranie i w
raporcie stoi, że symulacja nie jest oficjalna, nie jest powiązana z Goethe-Institut i nie
używa jego materiałów; punktuje wyłącznie Lesen i Hören. **Struktura danych została pod
starymi nazwami**: `data/core/cils.js`, `cils-run.js`,
`cils-html.js`, `cils-report.js`, `views-cils.js`, trasa `#/cils`, klucze `cils.*` (ta sama
zasada co pola `it*`, D4). Zmienia się treść i napisy, nie nazwy. Poniżej „prowa" znaczy
moduł egzaminu, bez względu na nazwę pliku.

ADR-009 postanowił, że dwie prowy produkcyjne dostają **wykrycie, nigdy oceny**: słuchanie
i czytanie mają wagę za pozycję w oficjalnych kryteriach, a pisanie i mówienie na prawdziwym
egzaminie oceniają ludzie według siatki. Symulator, który mówi „70%, zdałbyś", obiecuje
coś, czego nie sprawdził, a od tego certyfikatu bywa zależny pobyt albo obywatelstwo.
Moduł punktowany bez ani jednego pytania (pusta skorupa) jest „niezmierzony", nie „poniżej
progu": inaczej pusta sekcja zamieniałaby wynik w pewne „nie".

Kiedy model zaczął te dwie prowy czytać (ADR-009-bis), decyzja przestała dotyczyć naszej
arytmetyki i zaczęła dotyczyć cudzej prozy. Dlatego reguła siedzi w **kodzie**:
`cils-report.js` (globalna `CilsReport`, czysta funkcja napisu) wycina całe zdania, w
których stoi ułamek, procent, liczba obok słowa „punkty" albo słowo werdyktu w którymś z
sześciu języków. `llm.js` przepuszcza przez nią odpowiedź, zanim ktokolwiek ją zobaczy —
to ten sam układ co `clamp`: własność programu, nie prośba w instrukcji, więc przeżywa
model, który zignoruje polecenie, i podmianę dostawcy.

**Drugi format: telc Deutsch B1·B2 Pflege (specs/008-pflege).** `EXAM_FORMATS` w
`data/core/cils.js` trzyma dwa formaty: `goethe-b1` (to samo co `CILS_FORMATO`, zachowanie bez
zmian) i `telc-pflege` (Hören 4 Teile, Lesen 4 + Sprachbausteine 2 pod jednym zegarem 60 min,
Schreiben, Sprechen; stała liczba itemów w każdym Teil, źródło w `specs/008-pflege/telc-formato.md`).
Symulacja deklaruje `formato:`, a `Cils.formato(sim)` zwraca jej format. Goethe liczy się
trybem `perModulo` (próg 60% na moduł), telc trybem **`fasceRicettive`**: suma punktów części
receptywnej i pasmo (0-26 / 27-42 / 43-59), **bez pola `verdetto`**. Pasmo to nie wynik:
prawdziwy certyfikat telc zależy od egzaminu ustnego, którego symulator nie ocenia, więc
ekran pokazuje `X/max`, nazwę pasma i stałe zdanie, że certyfikat zależy też od części ustnej.
Słowa „zdane" nie ma w żadnym języku i nie ma pola, z którego dałoby się je kiedyś wyczytać.

**Czego to nie łapie, i jest to napisane w pliku:** werdykt bez liczb i bez tych słów
(„sei pronto per l'esame") przechodzi. Filtr zwęża szczelinę i jej nie zamyka, dlatego
zdanie o tym, że symulator nie ocenia produkcji, stoi przy referacie na stałe.

**Prowa ustna przychodzi w dwóch krokach**, i to jest kształt decyzji, nie przypadek.
W czasie prowy mamy tylko temat i nagranie: mikrofon trzyma `MediaRecorder`, a
`Audio2.listen` i tak zamyka się przy pierwszej pauzie (`audio.js:258`), więc transkrypcja
minutowej wypowiedzi na żywo nie istnieje. Tekst powstaje **po egzaminie**, w rewizji bez
zegara, gdzie uczeń odsłuchuje siebie i spisuje, co powiedział. To są **jego słowa**, nigdy
transkrypcja, i referat mówi to tymi słowami: napisać „transkrypcja" znaczyłoby twierdzić,
że coś usłyszeliśmy. Dopiero ten tekst wchodzi do tego samego `Writing.analyse`, co prowa
pisemna — czyli punkt 5 z ADR-009, wreszcie dotrzymany, inną drogą niż zakładał.

Tą samą granicą przechodzi lematyzacja: `lemma-morf.js` (globalna `LemmaMorf`: kandydaci niemieccy,
czyli końcówki rzeczownika i przymiotnika, cofnięcie umlautu, stopniowanie, zamknięta lista
wyrazów funkcyjnych i tabela stopniowań nieregularnych `IRREGULAR_DEGREES`: `besser`→`gut`,
`höher`→`hoch`, `mehr`→`viel`, `lieber`→`gern`, `nächst`→`nah`) przed `lemma.js` (indeks odwrotny z koniugatora,
słownik kursu, werdykt). **Granica, zadeklarowana w kodzie:** czasownik rozdzielny z partykułą oddaloną w zdaniu (`Ich
stehe früh auf`) NIE jest sklejany z powrotem w `aufstehen`; indeks zna tylko formy, które
generuje `Verbs` (także całe frazy `steht auf`), a oderwanego `stehe` ani `auf` nie indeksuje.
Sklejenie wymaga składni zdania, nie wyszukiwania słowa. Formy rzeczowników zachowują wielką
literę, bo lista frekwencyjna ją zachowuje.
To jest podział na KANDYDATÓW i WERDYKT: reguła formy jest czystą
funkcją napisu, werdykt wymaga zbudowanego słownika całego kursu.
`Lemma.resolve` woła wyłącznie karta słowa w czytance, i tam forma z indeksu koniugatora, której
bezokolicznika słownik kursu nie zna, i tak dostaje bezokolicznik („sitzt" → `sitzen`, pole
znaczenia puste). Ekran pokrycia tego nie dziedziczy: „znane" liczy własną funkcją
(`hasloKursu` w `frequency.js`) i znaczy „przerobione na lekcji". Rzeczowniki takiego zejścia
nie mają, bo ich kandydaci to zgadywana liczba mnoga, a nie indeks.

Kryterium podziału jest wszędzie to samo i nie jest nim długość pliku: **czysta funkcja
osobno od tego, co dotyka przeglądarki**. Pierwsza połowa daje się sprawdzić w `node:test`
za grosze, druga wymaga Playwrighta — i dopóki mieszkają w jednym pliku, cały plik kosztuje
tyle, co ta droższa połowa. Odwrotnie też: nie dzielimy dlatego, że plik jest długi.
`store.js` i `verbs-data.js` zostają w całości, bo rozbicie ich rozdzieliłoby rzeczy, które
muszą się zgadzać (tożsamość rekordu w stanie, tabele jednego języka). `views-cils.js`
też zostaje: po wyprowadzeniu przebiegu (`cils-run.js`) i markupu (`cils-html.js`) każda
jego linia dotyka zegara, DOM-u albo mikrofonu, więc dalszy podział szedłby już za liczbą
linii, a nie za granicą czystości. `llm.js` zostaje z tego samego powodu: czyste kawałki
wyszły do `llm-rules.js`, `llm-prompts.js` i `llm-providers.js`, a to, co zostało, to trzy
wejścia i bramki, które ich pilnują — same skutki uboczne. `views-lesson.js` tak samo:
przebieg ćwiczeń (które widać, które zostały, dokąd prowadzi „Dalej”) wyszedł do
`lesson-run.js` (globalna `LessonRun`, czyste funkcje na małym stanie), a w widoku zostało
rysowanie lekcji i podpinanie zdarzeń.

Te cztery pliki przekraczają limit 300 linii z `code-standards.md` i to jest świadome
odstępstwo, nie przeoczenie: limit liczy linie, a kryterium tego projektu liczy
testowalność, i przy konflikcie wygrywa kryterium. **Liczby nie ma w tym zdaniu celowo** —
poprzednia wersja mówiła „`views-cils.js` (306 linii)", plik urósł do 422 i zdanie
zgniło po cichu, dokładnie jak wiersze tabeli Baseline przed `baseline.mjs`. Aktualny stan:
`wc -l assets/js/*.js | sort -rn`.

## Kontrakty

### Lekcja — kształt po scaleniu
```js
{ id, cefr, titleIt, title, theme, objectives[],
  theory[], grammar{title,note,table{head,rows},examples[{it,tr,note}]},
  vocab[{it,tr,ex}], dialogue{titleIt,lines[{who,it,tr}]}, culture{title,text},
  exercises[] }
```
Pola `theory[]` przyjmują stringi albo obiekty: `{h,p}`, `{h,list}`, `{list}`, `{trap}`, `{contrast}`, `{tip}`.
`{contrast}` to uwaga „w twoim języku jest inaczej” — pisze się ją **od nowa** dla każdego języka,
nie tłumaczy: dla Polaka chodzi o rodzaj nijaki i deklinację, dla Amerykanina o to, że angielski
nie ma rodzaju gramatycznego w ogóle. Zawartość `p`, `trap`, `contrast`, `tip` jest wstawiana jako
HTML (celowo, dla wyróżnień) — nie wolno tam wstawiać treści pochodzącej od użytkownika.

### Pseudopoziom PFL: niemiecki dla pielęgniarek (specs/008-pflege)

`PFL` („Deutsch für die Pflege") jest rejestrowany jak poziom CEFR, ale nim nie jest: to ścieżka
równoległa dla personelu pielęgniarskiego, od B1 ogólnego. Trzy pola `registerLevel` go odróżniają:

- **`sequential: false`**: poziom nie wchodzi do testu poziomującego ani do łańcucha „następna
  lekcja" (`placement.js`, `views-placement.js`, `core.js`, `app.js`, `views-path.js`). Poziom bez
  tego pola jest sekwencyjny, więc A1-C2 zachowują się jak dawniej.
- **`notice`**: klucz napisu pokazywany w bloku `role="note"` na ścieżce poziomu i w nagłówku
  każdej jego lekcji. Dla PFL mówi, że treść jest wygenerowana, jeszcze nie przejrzana przez
  personel medyczny i nie jest poradą medyczną. Po recenzji pielęgniarki (faza 7) zdanie o braku
  recenzji znika, reszta zostaje.
- Lekcje PFL mają w `cefr` **prawdziwy** poziom (`B1`/`B2`), nigdy `PFL`: pole trafia do promptów
  LLM („level X of the CEFR"). Poziom lekcji czyta się z prefiksu id przez `Registry.levelCodeOf`
  (`pfl-u01-l1` → `PFL`), a nie wyrażeniem `[a-z]\d`, które znało tylko kody CEFR.

Jednostki PFL nie mają odpowiednika w `versione-statica`, więc ich cel liczbowy leży w ręcznie
pisanym `scripts/own-target.json` (`porting-target.json` jest regenerowany i nadpisałby wpis).
Etap `human` dla poziomu z `human: true` wymaga wierszy `ESITO:` i `REVISORE:`; `REVISORE: in attesa`
jest ważne do recenzji na końcu przebiegu. Nic z PFL nie idzie do upstreamu: tamten kurs jest
kursem włoskiego i tych części nie potrzebuje (decyzja użytkownika, 2026-11-19).

### Pola `it*` niosą język uczony (D4)

Kurs powstał jako rozwidlenie kursu włoskiego i **nazwy wewnętrzne nie zostały zmienione**:
`it`, `titleIt`, `hintIt`, `glossIt`, `lexIt`, `dir: "toIt"` oraz klucze fiszek zachowują swoje
nazwy, ale **trzymają tekst w języku UCZONYM, czyli po niemiecku**. `it` nie znaczy „włoski",
znaczy „to, czego uczeń się uczy". Kod i dane czytają je tak samo jak dawniej, a `vocab[].it`
zawiera więc `der Tisch`, nie `tavolo`. Kierunek `toIt` w ćwiczeniu `trans` to tłumaczenie NA
język uczony (z wyjaśnień na niemiecki). Nazwy cils (pliki `cils*.js`, trasa `#/cils`, klucze
`cils.*`) zostały z tego samego powodu.

**Dlaczego nie rename.** Wspólny silnik ma dalej przyjmować poprawki z `versione-statica` przez
cherry-pick (zob. „Silnik wspólny: najpierw upstream"). Rename `it` → `de` w setkach miejsc
zrobiłby z każdej takiej poprawki ręczną rekonstrukcję i rozjechał dwa repozytoria na stałe,
w zamian za nazwę, którą czyta tylko programista. Cena: pole `it` z niemieckim tekstem jest
mylące dla kogoś, kto nie przeczytał tego akapitu, i dlatego stoi tutaj. Kto dopisuje dane,
wpisuje niemiecki do pól `it*` i wyjaśnienie do `tr`, `hint`, `gloss`.

Klucz fiszki to nadal samo pole `it`, czyli niemieckie słowo (rzeczownik z rodzajnikiem).
Rodzajnik `der`/`die`/`das` rozpoznaje `FlashModes` (`ARTICLE` w `flash-modes.js`) w trybach,
które go używają.

### Podział pola na warstwy

Reguła: w `core` siedzi to, co jest w języku uczonym (niemieckim), sprawdza odpowiedź albo trzyma strukturę.
W nakładce siedzi to, co uczeń czyta po swojemu.

| `data/core/` | `data/i18n/<lang>/` |
|---|---|
| `id`, `cefr`, `icon`, `titleIt`, `tags[]` | `title`, `theme`, `objectives[]`, całe `theory[]`, całe `culture` |
| `grammar.examples[].it` | `grammar.title`, `note`, **cała** `table` (head i rows), `examples[].tr` i `.note` |
| `vocab[].it`, `.ex` | `vocab[]` → `tr` |
| `dialogue.lines[].who`, `.it` | `dialogue.lines[]` → `tr` |
| `t`, `a`, `dir`, `verb`, `tense`, `persons`, `tokens`, `text`, `gaps`, `it`, `alt`, `say` | `q`, `why`, `hint`, `tr`, `setting`, **całe** `opts[]` |
| `pairs[].it`, `items[].it` i `.a`, `lines[].it`, `.sp`, `.choices`, `.a` | `pairs[].tr`, `items[].gloss`, `lines[].tr` i `.answerTr` |

Dwa miejsca wymagają uwagi:

- **`grammar.table` i `ex.opts` idą w całości do nakładki**, razem z niemieckimi komórkami. Nie ma
  w nich znacznika, która kolumna jest po niemiecku, a która w języku ucznia — zależy to od tabeli.
  Decyzję „to tłumaczę, tego nie ruszam” podejmuje więc tłumacz, nie skrypt. Te napisy nigdy
  nie są wypowiadane, więc powielenie ich w każdym języku nic nie kosztuje po stronie nagrań.
- **`gender.opts` zostaje w `core`**, mimo że to też `opts`. To zamknięty zbiór form niemieckich
  (`der`/`die`/`das`; przypadek ćwiczy się własnym `opts`, np. `den`/`dem`/`des`), który musi się
  zgadzać z `items[].a` (`validate.mjs` odrzuca `items[].a` spoza `opts`); wystawienie go na tłumaczenie psuje sprawdzanie.
- **`tags` zostaje w `core`**, choć wygląda na etykietę do czytania. To tablica **id** z
  `GRAMMAR_REF` (`g-presente`, `g-pron-diretti`, …), a nie napisów: tytuły tych haseł są już
  przetłumaczone na pięć języków pod kluczem `ref:<id>`, więc quaderno błędów nazywa zagadnienia
  ich słowami, nie dopisując ani jednego napisu. Każda lekcja ma co najmniej jeden tag;
  pojedyncze ćwiczenie może dopisać `tag:` i nadpisać dziedziczenie z lekcji.
  `validate.mjs` odrzuca lekcję bez tagów i tag, którego nie ma w `GRAMMAR_REF`.
- **W warstwie neutralnej nie ma ani jednego słowa w języku ucznia.** Etykieta konstrukcji pisze
  się po niemiecku (`Perfekt mit haben`, nie `+ imiesłów`), a prompt ćwiczenia po niemiecku, nie
  po polsku ani po włosku. Dopóki jednym językiem bazowym był polski, taki wyciek był niewidoczny:
  wyglądał jak poprawny tekst. Pilnuje tego `validate.mjs`, i to na **danych**, a nie na tekście
  pliku: skanuje wartości warstwy neutralnej ZANIM nałoży się nakładka, więc komentarz po polsku
  go nie myli w żadną stronę. Reguły skanu siedzą w `scripts/neutral-letters.mjs` (`scanValues`)
  i wołają je też `check_porting.mjs` oraz `review_lot.mjs`: jeden skaner, trzy bramki. Zastąpił
  on regex „litery włoskie", który stał w `validate.mjs`; dwa alfabety w jednej bramce byłyby
  błędem, a `upstream` ma swój własny. Skaner robi dwie rzeczy: odrzuca litery spoza zbioru
  `a-z A-Z ä ö ü ß Ä Ö Ü ẞ é É` (a więc `à è ì ò ù`, litery włoskie, i `ą ę ł ż ź ć ń ś ñ ç` …)
  oraz słowa funkcyjne włoskie z krótkiej zamkniętej listy (`della`, `nella`, `perché`, `anche`,
  `questo` …). **Granica tego gate:** angielskie „house" ani polskie „dziadek" przez niego nie
  przejdą, bo nie mają czego; na to nie ma automatu i zostaje czytanie danych oczami (w tym
  drugim sędzią lotu, zob. „Cykl partii treści").

Tablice łączą się **po indeksie**, więc ich długość musi być identyczna po obu stronach.
`LINGUAI.applyStrings(lang)` (`assets/js/i18n-merge.js`) jest idempotentne i nigdy nie nadpisuje pól
neutralnych — dlatego drugi język można nałożyć na te same obiekty bez przeładowania strony.

### Ocena odpowiedzi pisanej (D7)
`Txt.checkOpen` (`text.js`) rozstrzyga trzy stany. Odpowiedź różniąca się od wzorca wyłącznie
transkrypcją `ae`/`oe`/`ue`/`ss` zamiast `ä`/`ö`/`ü`/`ß`, albo małą literą rzeczownika
(`die strasse` dla `die Straße`), jest **prawie dobra** (`near`, ten sam komunikat „spróbuj
jeszcze raz"). **Opuszczony umlaut jest błędem**: `Madchen` dla `Mädchen` to inne słowo, tak jak
`schon`/`schön` i `Bar`/`Bär`, więc nie ma tolerancji „a za ä". Wielka litera w środku wzorca
jest porównywana ściśle; tolerowana jest tylko początkowa. Pasek znaków oferuje `ä ö ü ß Ä Ö Ü`.

### Ćwiczenie
Typ w polu `t`. Czternaście typów, po trzech plikach, wg tego CO ROBI UCZEŃ:

- `exercises-choice.js` — wybiera: `mcq`, `truefalse`, `multi`, `match`, `gender`, `minpair`
- `exercises-text.js` — pisze: `fill`, `trans`, `cloze`, `order`, `conj`
- `exercises-voice.js` — słucha i mówi: `listen`, `speak`, `dialogue`

Każdy woła `Ex.register(typ, builder)`, a `Ex.build` pyta o rejestr dopiero przy budowaniu
ćwiczenia. Builder zwraca `{html, wire(root, onDone)}`, `onDone(ok)` wywoływane **dokładnie
raz** — na tym opiera się licznik postępu lekcji oraz przechwytywanie błędów, które owija
`wire` (`assets/js/errors.js`).

**Nieznany typ nie wywraca lekcji**: dyspozytor oddaje kafelek „nieznany typ" o poprawnym
kształcie. To znaczy, że zapomniany `<script>` rodziny wygląda jak działający kurs z jednym
zepsutym ćwiczeniem — dlatego `tests/dom/exercises.spec.js` sprawdza nie tylko kształt, ale
i to, że zbudowany kafelek ma `data-idx`, czego zastępnik nie ma.

`minpair` nie stoi w żadnej lekcji: powstaje w czasie działania z `data/core/phonetics.js`.
`truefalse` też nie występuje w lekcjach, ale jest w czytankach.

### Odmiana czasowników
`Verbs.conjugate(infinitiv, tenseKey)` zwraca sześć form (`ich, du, er/sie/es, wir, ihr, sie/Sie`)
albo `null` na pozycjach bez formy (np. `ich` w trybie rozkazującym). Klucze czasów:
`praes, praet, perf, plusq, fut1, fut2, konj2, konj2Verg, konj1, imper`. Nieregularne (mocne,
mieszane, modalne, `sein`/`haben`/`werden`/`wissen`) siedzą w tablicy `IRR`; reszta jest
wyprowadzana regułami (końcówki słabe, `-eln`/`-ern`, `-ieren` bez `ge-`). Tabele (`IRR`,
końcówki, `SEIN_VERBS`, `PREFIX_KIND`, `REFLEXIVE`, `TENSES`, `COMMON`) leżą w `verbs-data.js`:
dopisanie czasownika nie dotyka pliku z algorytmem. W `verbs.js` została lista przedrostków
i jej wyjątki (`UNSPLIT_VERBS`, `STEM_INITIAL_VERBS`, `UNRELATED_VERBS`), bo to strojenie
heurystyki, a nie niemczyzna do przeglądania.

- **Pomocniczy czasownik Perfekt**: `SEIN_VERBS` to czasowniki z `aux: "sein"` w `IRR` plus
  zamknięta lista regularnych (`reisen`, `wandern`, `aufstehen`, `passieren` …); reszta idzie
  przez `haben`. Dopisując czasownik ruchu lub zmiany stanu, sprawdź, czy nie ma go na tej liście.
- **Przedrostki rozdzielne i nierozdzielne.** Zamknięta lista rozdzielnych (`auf-`, `an-`,
  `zurück-`, `zusammen-` …, dłuższe przed krótszymi, żeby `zurück-` wygrało z `zu-`) i
  nierozdzielnych (`be-`, `ver-`, `er-`, `ent-`, `zer-`, `miss-` …). Przedrostki `über-`,
  `unter-`, `durch-`, `wieder-` i `um-` bywają jednym i drugim, więc o każdym czasowniku z
  tabeli decyduje `PREFIX_KIND` (`umziehen` rozdzielny, `umarmen` nie); poza tabelą `um-` jest
  rozdzielny, a pozostałe trzy nie. Rozdzielny dostaje partykułę na końcu formy prostej
  (`steht auf`), a imiesłów wstawia `ge-` za przedrostkiem (`aufgestanden`); nierozdzielny i
  `-ieren` nie dostają `ge-`.
- **Zwrotne** (`sich waschen`): zaimek `mich/dich/sich/uns/euch/sich` doklejany jest za formą
  osobową. Przeczenia silnik NIE zna: „nicht" i szyk zdania to nie jego sprawa.
- **Konjunktiv II: jaką formę pokazujemy.** Tabela dla ucznia pokazuje formę syntetyczną
  (`wäre`, `hätte`, `könnte`) tylko tam, gdzie wpis `IRR` ma jawny rdzeń `konj2`: pomocnicze,
  modalne, `wissen`, mocne `nehmen/kommen/gehen/geben`, mieszane `bringen/denken`. Wszystkie
  pozostałe czasowniki (słabe, a także `fahren`, `waschen`, `stehen`) pokazują `würde` +
  bezokolicznik, żeby nie uczyć rzadkich form syntetycznych. **Przy ocenie odpowiedzi forma
  syntetyczna jest przyjmowana** (`exercises-text.js`, `SYNTHETIC_STEMS`: `führe`, `wüsche`,
  `stünde`/`stände`): uczeń, który zna `stünde`, nie traci punktu za to, że tabela go nie
  pokazuje. `konj2Verg` i `konj1` biorą te same zasady, a `möchten` ma tylko teraźniejszość.

## Dźwięk

Głos kursu to **nagrania**, nie synteza w przeglądarce. Powód: na Linuksie Web Speech API
sięga zwykle po espeak-ng (synteza formantowa, brzmi mechanicznie), a jakość na pozostałych
systemach jest nieprzewidywalna. Backend odpadał, bo zabiłby statyczność.

- **Głosy**: `de-DE-KatjaNeural` (główny, `VOICE_PRIMARY`) i `de-DE-ConradNeural` (rozmówca
  w dialogach i konwersacjach, `VOICE_OTHER`), obie stałe w `scripts/build_audio.py`.
- **Akcent poprawia się tabelą `STRESS_FIXES` w `scripts/build_audio.py`, dziś PUSTĄ.** Lista
  niemiecka powstanie dopiero z odsłuchu: wpis wolno dopisać tylko słowu, które odsłuchano i
  które głos czyta źle; wydedukowanych wpisów nie ma. Grafia poprawiona idzie
  **wyłącznie do syntezatora**: `voiced_text()` przepisuje napis przed wysłaniem, a
  `audio_hash()` liczy skrót z napisu ORYGINALNEGO. Uczeń nadal czyta oryginał, plik zostaje
  pod swoim adresem, zmienia się samo nagranie. To jedyne miejsce, gdzie tekst mówiony
  rozjeżdża się z pisanym, i dlatego rozjazd jest jedną funkcją, a nie drugą kopią danych.
  Zasada dopisywania: słowo, którego OBA odczyty występują w kursie (homograf), do tabeli NIE
  wchodzi; taki przypadek trzeba rozdzielić po zdaniu, nie po słowie.
- **Zmiana tabeli to zmiana nagrań, w trzech krokach**: usuń pliki zdań z tym słowem,
  przebiegnij `build_audio.py` bez `--force`, podnieś sufiks w `AUDIO_CACHE` w `sw.js`.
  Krok trzeci jest obowiązkowy: treść pod tym samym adresem się zmienia, a guska trzyma
  nagrania cache-first bez unieważniania.
- **Zmiana głosu to trzy kroki, nie jeden.** Nazwa pliku jest skrótem TREŚCI, a nie głosu,
  więc sama podmiana stałej nie rusza ani jednego pliku, a `--force` przegenerowałby
  wszystkie (dziesiątki MB ruchu w gicie) zamiast tych, które faktycznie się zmieniają.
  Kolejno: (1) stała w `scripts/build_audio.py`; (2) usunięcie plików TEGO głosu (skróty
  z właściwej połowy `scripts/audio-strings.json`) i przebieg bez `--force`; (3) **sufiks
  w `AUDIO_CACHE` w `sw.js`**, bo guska trzyma nagrania cache-first bez unieważniania,
  a `sweepAudio()` tego nie wyłapie: skrót nie jest sierotą, jest identyczny. Bez kroku (3)
  uczeń, który już korzystał z kursu, zostaje ze starym głosem na zawsze.
- **Kto co robi**: `assets/js/recordings.js` (globalna `Recordings`) odpowiada wyłącznie na
  pytanie „czy to zdanie ma nagranie i pod jakim adresem" — jest czystą funkcją napisu i to
  jedyna część dźwięku, która ma bliźniaka po stronie budowania. `assets/js/audio.js` to
  kaskada nad nim: nagranie → synteza systemowa → cisza, plus rozpoznawanie mowy.
- **Nazwa pliku** = FNV-1a 64-bit treści napisu, `audio/<xx>/<hash>.mp3`. Ta sama funkcja
  po obu stronach: `audio_hash()` w Pythonie i `Recordings.hash()` w `assets/js/recordings.js`.
  **Zmiana jednej wymaga zmiany drugiej** — inaczej wszystkie nagrania stają się nieosiągalne.
- **Indeks**: `data/audio-index.js` to sklejone, posortowane skróty. `recordings.js` szuka w nim
  binarnie, więc rozstrzygnięcie „jest nagranie czy nie" jest synchroniczne i nie generuje 404.
  Plik musi być wczytany **przed** `recordings.js`, a ten przed `audio.js` — kolejność
  w `index.html` jest istotna i powtórzona w `PRECACHE` oraz w stałej `AUDIO` w harnessie.
- **Normalizacja**: `norm()` (zwężenie białych znaków + trim) musi być identyczna
  w `extract_strings.mjs` i w `recordings.js`. Rozjazd = cicha ucieczka do syntezy systemowej.
- **Tempo**: w trybie nagrań to `playbackRate`, nie `SpeechSynthesisUtterance.rate`.
  Chrome zachowuje wysokość dźwięku, więc spowolnienie nadal brzmi naturalnie.

Rebuild po dopisaniu lekcji:

```bash
node scripts/extract_strings.mjs
uv run --script scripts/build_audio.py          # tworzy tylko brakujące pliki
```

Nazwy oparte na skrócie treści oznaczają, że niezmienione zdania zachowują swój plik:
kolejne przebiegi nie generują ruchu w gicie.

## Pary minimalne

`data/core/phonetics.js` (same wyrazy niemieckie) plus nakładki z glosami i uwagą kontrastywną.
Ćwiczenie `minpair` odtwarza jeden z dwóch wyrazów i pyta który.

**Nagranie jest warunkiem istnienia tego ćwiczenia.** Synteza systemowa myli dokładnie te
dźwięki, o które w nim chodzi, więc zejście do niej nie byłoby gorszą jakością, tylko
zadaniem bez odpowiedzi. Widok pomija pary, dla których nagrania brakuje.

**Dopisując parę, uruchom `uv run --script scripts/check_minpairs.py`.** Głos honoruje
akcenty nierówno: „pèsca" i „pésca" dostają różne pliki, ale „vènti" i „vénti" dają nagranie
bajt w bajt takie samo. Para nie do odróżnienia ze słuchu uczy tylko zgadywania i nie widać
tego ani w kodzie, ani w testach, ani na ekranie. Z tego powodu w kursie nie ma zbioru dla
„o" otwartego i zamkniętego: żadna z trzech par nie przeszła.

Kurs niemiecki ma cztery zbiory: długie i krótkie samogłoski, `ü`/`i`, `ö`/`e` oraz `s`/`z`
na początku wyrazu (wszystkie 21 par przeszło `check_minpairs.py`). **Zbioru `ch` [ç]/[x]
nie ma i nie będzie**: to dwa warianty jednego fonemu zależne od poprzedzającej samogłoski,
więc prawdziwe pary minimalne istnieją tylko z wyrazami marginalnymi („Kuhchen"/„Kuchen"),
a ten plik przyjmuje wyłącznie zwykłe wyrazy standardowego niemieckiego po obu stronach.
Uwaga przy czytaniu wyniku: krótkie wyrazy mają u głosu stałą minimalną długość (1,92 s),
więc ta sama liczba bajtów przy każdym wyrazie to nie błąd; o różnicy decyduje skrót.

## Praca bez sieci

`sw.js` (w katalogu głównym, bo tam sięga scope) plus `manifest.webmanifest`.
Dwie strategie i obie mają powód. **Prefiks pamięci to `impara-tedesco-`** (`impara-tedesco-shell-<wersja>`,
`impara-tedesco-audio-<n>`), nie `linguai-`: kurs włoski stoi na tym samym originie github.io, a jego
guska przy aktywacji kasuje każdą pamięć o prefiksie `linguai-*`, więc wspólny prefiks pozwoliłby
jednemu kursowi wyczyścić drugiemu cache. `activate` w `sw.js` kasuje wyłącznie własny prefiks.
Z tego samego powodu stan ucznia leży pod kluczem `linguai.tedesco.v1` (zob. „Czego nie zmieniać"):
profil włoski (`linguai.italiano.*`) w tym samym `localStorage` nie jest czytany, importowany
ani kasowany. Marka kursu to **„Deutsch lernen"** (manifest, szyna, `og:*`, ścieżka
`/lerne-deutsch/`). Strategie:

- **Nagrania** — cache-first, bez unieważniania. Nazwa pliku jest skrótem treści zdania,
  więc plik pod danym adresem nigdy nie zmienia zawartości; poprawione zdanie dostaje
  po prostu inny adres. Sierotę po starym zdaniu sprząta `sweepAudio()` przy aktywacji,
  porównując pamięć z `data/audio-index.js`.
- **Kod i dane** — network-first, pamięć jako siatka pod spodem. **Nie zamieniaj tego na
  cache-first.** Projekt nie ma kroku budowania, więc pliki nie mają skrótu w nazwie i
  jedyną wersją jest `SW_VERSION`. Zapomniane podniesienie przy cache-first zamraża
  ucznia na starym kodzie: on tego nie zauważy ani nie odkręci, a my nie zobaczymy
  tego w żadnym logu.

Rejestracja idzie **tylko po http(s)** (`PWA.register()` w `assets/js/pwa.js`). Z `file://`
rejestracja rzuca wyjątkiem, a otwieranie kursu z dysku jest wymogiem projektu:
strażnik stoi na protokole, nie w `try/catch`, i żadna ścieżka kodu nie zakłada, że
worker istnieje. Zakładka Ustawienia pokazuje, w którym z trzech stanów jest kurs.

Cudzych domen worker nie dotyka w ogóle: nieprzejrzysta odpowiedź w pamięci to rozmiar bez
możliwości sprawdzenia treści. Do niedawna kosztowało to wygląd kursu bez sieci, bo kroje szły
z `fonts.googleapis.com` i przez tę właśnie regułę nie trafiały do pamięci.
**Wszystkie kroje leżą teraz w `assets/fonts/`**, są w `PRECACHE`, a `index.html` nie odpytuje
żadnej cudzej domeny. Nie jest to tylko nawyk: `font-src 'self'` w polityce CSP sprawia, że
dopisany kiedyś `@import` z Google byłby po prostu zablokowany, a strona zjechałaby na krój
zastępczy bez słowa. Zmierzone, nie założone: pliki ładują się **także z `file://`** — obawa,
że CORS je tam zablokuje, okazała się nietrafiona, natomiast `<link rel="preload" crossorigin>`
faktycznie tam pada i dlatego go nie ma.

Trzy rodziny, bo design system ma trzy rejestry: **Spectral** (szeryfowy) na nagłówki,
**Manrope** (bezszeryfowy) na tekst i interfejs, **JetBrains Mono** na poziomy CEFR i inne
klasyfikatory. Podział na podzbiory jest ten sam co wcześniej — `latin` i `latin-ext` na
rodzinę, bo polskie znaki diakrytyczne siedzą w `latin-ext`. Mono jest wyjątkiem i ma sam
`latin`: pisze kody CEFR i nazwy grup czasownikowych, czyli ASCII, a znak spoza zakresu
i tak spada do następnego kroju w stosie, po jednym znaku. Manrope i JetBrains Mono są
zmienne (jeden plik na całą oś grubości); Spectral nie jest i dlatego ma dwa pliki na
podzbiór, 600 na nagłówki i 700 na duże liczby — sztuczne pogrubienie szeryfowego kroju
widać gołym okiem, więc drugi plik jest tańszy niż artefakt.

## Biblioteka: długie teksty, które przychodzą z poziomem

Kurs miał 1514 ćwiczeń i 2252 słowa do CZYTANIA. Uczył dużo i dawał mało do
skonsumowania — a od B1 w górę to jest ta połowa, której brakuje najbardziej.

**Biblioteka nie jest nowym typem danych.** Tekst na sześćset słów ma tę samą budowę co
czytanka: `sentences[]`, `glossIt`, `lexIt`, `questions`. Różnica jest w DŁUGOŚCI, więc
nie ma osobnego widoku ani osobnego globalnego: `LINGUAI.addReadings` (registry.js)
dokłada je do tej samej listy, a `views-reading.js` rysuje je bez zmiany jednej linii.

**Wchodzą z poziomem, nie przy starcie.** `data/core/library-<lvl>.js` stoi w `dataFiles`
poziomu, dokładnie jak pliki lekcji, i nie ma go w `PRECACHE` — tak samo jak lekcji.
Dziesięciokrotność prozy krótkich czytanek nie może się ładować komuś, kto jej nigdy nie
otworzy. Lista czytanek rysuje więc to, co ma, dociąga resztę i rysuje jeszcze raz: ten
sam wzorzec co ekran pokrycia (`views-frequency.js`), i z tego samego powodu — lista,
która po cichu jest krótsza, wygląda jak lista kompletna.

Dwie rzeczy, które widok robi inaczej na długim tekście, obie z jednego powodu:

- **nie ma dyktanda** powyżej `DLUGI` (20 zdań). Dyktando z trzydziestu zdań to nie
  trudniejsze ćwiczenie, tylko ćwiczenie bez końca, i dowiadujesz się o tym po dziesiątym;
- **jest znacznik miejsca**: `state.library[id].frase` zapisuje się W TRAKCIE słuchania
  (`onLine`), nie na końcu, bo uczeń, który zamyka kartę w połowie, jest dokładnie tym,
  dla którego to istnieje. Przycisk „wznów" pojawia się tylko wtedy, gdy jest dokąd wrócić.

**Długość tekstu jest bramką, nie prośbą.** `validate.mjs` liczy słowa każdego tekstu
biblioteki i kończy się kodem 1 poza przedziałem 400-800. Przedział bierze się z planu
(`specs/006-input-e-produzione`, DoD dla O1), gdzie stał jako proza przez całą fazę: A1
miał wtedy 289 słów, A2 381, i faza zamknęła się na zielono, bo liczby nikt nie mierzył.
Sprawdzane są **oba** krańce: podniesienie sufitu to decyzja do podjęcia w planie, nie
linia do cichego przekroczenia tutaj. Bramka odróżnia tekst biblioteki od krótkiej
czytanki po tym, z którego pliku przyszedł, a nie po liczbie zdań: tego nie da się
zgadnąć z danych.

Nagrania powstają normalnie: `extract_strings.mjs` wylicza pliki `library-*.js` z katalogu
(a nie z ręcznej listy), więc tekst dopisany do poziomu, o którym nikt nie pamiętał, i tak
dostanie swoje mp3. Bez tego zjechałby na syntezę systemową, nie mówiąc o tym ani słowa.

**Po dopisaniu pliku do `assets/js/` albo `data/core/` dopisz go do `PRECACHE` w `sw.js`
i podnieś `SW_VERSION`.** Inaczej pierwszy start bez sieci padnie na brakującym skrypcie.

Tej prośby nie trzeba już pamiętać: `node scripts/check_precache.mjs` porównuje to,
co ładuje `index.html`, z `PRECACHE` i kończy się kodem 1, wypisując brakujące pliki.
Chodzi w CI. Porównanie idzie w jedną stronę, bo `PRECACHE` z założenia trzyma też
pliki dociągane w czasie działania (nakładki `ui-*.js`, kroje, ikony).
Gdyby mimo wszystko czegoś zabrakło, guska nie milczy: nazwa pliku, który nie
wszedł do pamięci, ląduje w konsoli (DevTools → Application → Service Workers).

### Nowa wersja się ogłasza, a nie wchodzi sama

`pwa-rules.js` (globalna `PwaRules`, trzy czyste decyzje) przed `pwa.js` (rejestracja,
nasłuchy, komunikat, przeładowanie). Podział jak przy `lemma-morf.js` / `lemma.js`:
reguła osobno od tego, co dotyka przeglądarki.

- **Nowa wersja czeka w kolejce.** W `install` NIE MA `skipWaiting()`: jedyna droga
  z „waiting" do „active" prowadzi przez `postMessage({typ:"przejmij"})` ze strony.
  Przejęcie w tle zostawiłoby otwartą kartę ze starym kodem nad nowymi plikami, a bez
  kroku budowania nazwy plików się nie zmieniają, więc stary kod sięgałby po adresy,
  których nowe wydanie już nie zna.
- **Zapowiedź przy otwarciu kursu**: przy wczytaniu strony i przy powrocie na pierwszy
  plan (na zainstalowanej aplikacji to jest prawdziwe otwarcie). Pytanie do serwera ma
  próg 15 minut, żeby przełączanie okien nie zamieniło się w serię żądań.
- **„Zaktualizuj" działa w dwóch krokach**: prośba do workera, przeładowanie dopiero po
  `controllerchange`. Przeładowanie w uchwycie kliknięcia otworzyłoby jeszcze raz starą
  wersję. Krzyżyk zostawia wersję w kolejce i komunikat wraca przy następnym otwarciu.
- **Pierwsza wizyta milczy.** Pierwszy worker też przechodzi przez „installed", więc bez
  warunku „strona miała kontrolera w chwili wczytania" uczeń dostawałby prośbę
  o odświeżenie strony, którą właśnie otworzył. Ten sam warunek trzyma przeładowanie
  po `clients.claim()`, żeby pierwsze wejście nie migało ekranem.
- **`updatefound` przychodzi za wcześnie**: worker jest wtedy w „installing", a
  `registration.waiting` jest puste. Przejście do „installed" widać wyłącznie przez
  `statechange` NA WORKERZE. Kod czytający `waiting` w tamtym uchwycie wygląda poprawnie
  i nie pokazuje komunikatu ani razu — pilnuje tego mutacja w `scripts/mutations.mjs`.

**Wersja ma odcisk treści: `v35.<12 hex>`.** Przeglądarka rozpoznaje wydanie po BAJTACH
`sw.js` i po niczym innym, a poprawka w `core.js` tego pliku nie rusza: dopóki wersja
była samą liczbą przepisywaną ręcznie, wydanie wychodziło bez szans na ogłoszenie się.
Odcisk to skrót treści wszystkich plików z `PRECACHE`; dopisuje go
`node scripts/check_swversion.mjs --napraw`, a bramka w CI (bez flagi) nie pozwala mu
zwietrzeć. Granica jest świadoma: liczy się powłoka, bo pliki poziomów dociągane są
w czasie działania i odświeżają się same strategią „najpierw sieć".

### Powroty: co kurs może zrobić bez serwera

Kurs nie ma jak przypomnieć o sobie: powiadomienia z zegarem (`TimestampTrigger`)
zniknęły z jedynej przeglądarki, która je miała, a push wymaga serwera, z którego
miałby wyjść. Zostają cztery rzeczy i żadna z nich nie jest powiadomieniem.

- **Trwała pamięć** (`navigator.storage.persist()`). Profil siedzi w `localStorage`,
  nie ma konta ani synchronizacji, więc to, co przeglądarka sprzątnie, przepada.
  Pytamy **raz na profil**, i to dopiero po pierwszej skończonej lekcji: odmowę pamięta
  przeglądarka, nie my, więc jedno podejście wydane na kogoś, kto jeszcze niczego nie
  zrobił, jest wydane na obcego. Pytanie pada przy starcie, nie na końcu lekcji, bo
  prośba o uprawnienie nad podsumowaniem przerywa coś, a przy otwarciu — nic.
- **Licznik na ikonie** (`navigator.setAppBadge`). **Domyślnie wyłączony**, i to jest
  decyzja o prywatności, nie preferencja: to jedyna rzecz, którą ten kurs rysuje poza
  własną stroną, i widzi ją każdy, kto spojrzy na telefon. Liczy karty wymagalne
  **w ciągu doby**, nie w tej sekundzie — licznik zapisuje się przy wyjściu i nikt go
  potem nie rusza, więc liczba „na teraz" dawałaby zero każdemu, kto właśnie skończył
  powtórki. Horyzont jest zadeklarowany w Ustawieniach i myli się w bezpieczną stronę:
  im dłużej ucznia nie ma, tym bardziej zaniża.
- **Zaproszenie do instalacji**. Nie marketing: instalacja jest tym, co czyni zgodę na
  trwałą pamięć prawdopodobną, a licznik w ogóle widocznym. Raz, po kilku lekcjach,
  a odmowa jest ostateczna. Gdzie `beforeinstallprompt` nie istnieje (Firefox, iOS),
  w miejscu przycisku stoi zdanie z instrukcją — martwy przycisk wygląda jak zepsuty
  kurs, a nie jak brakująca funkcja przeglądarki.
- **Plik `.ics`**. Jedyne przypomnienie, które naprawdę działa bez serwera, bo wykonuje
  je program, który uczeń i tak ma otwarty. Odwołuje się je w kalendarzu, nie tutaj.

`ics.js` jest czystą funkcją napisu i to nie jest kosmetyka: **tu psuje się cicho i
w cudzym programie**. Przecinek albo nowa linia w wartości nie psują wiersza, tylko go
KOŃCZĄ, a reszta czyta się jako następna właściwość; limit 75 **oktetów** (nie znaków)
przy polskich i niemieckich literach wypada w innym miejscu, niż podpowiada oko; a
rozcięcie pary zastępczej odbiera plikowi status UTF-8. `DTSTART` celowo nie ma ani `Z`,
ani `TZID`: RFC 5545 nazywa to czasem pływającym i o to chodzi, bo „siódma rano" ma
znaczyć siódmą tam, gdzie uczeń jest.

## Podgląd linku

Obrazek, który widać po wysłaniu komuś adresu kursu, powstaje ze skryptu, nie z ręki.
`scripts/og-template.html` maluje kartę arkuszem stylów samego kursu (stamtąd bierze kroje,
paletę OKLCH i papierowe tło z dwoma poświatami), a `node scripts/build_og.mjs` fotografuje
ją Chromium, tym samym, którego potrzebują testy DOM. Nowa zależność nie jest potrzebna.
Ponowne uruchomienie nie rusza gita: ten sam szablon daje ten sam plik co do bajtu, i to
właśnie czyni `assets/og/cover.png` wynikiem repozytorium, a nie doczepionym do niego
załącznikiem. Skrypt czeka na `document.fonts.ready` przed zdjęciem: bez tego zdjęcie ściga
się z plikami woff2 i Chromium maluje zastępczą szeryfową, co nadal wygląda jak
poprawna karta.

**Adres serwisu stoi w jednym miejscu**: w polu `homepage` w `package.json`. Czytają go
oba skrypty, więc zmiana domeny to zmiana tej jednej linii plus przebieg `build_og.mjs`.

**Znaczniki `og:*` i `twitter:*` w `index.html` są statyczne i po angielsku**, jako jedyne
napisy na tej stronie. Robot czytający link nie wykonuje ani jednej linii naszego kodu, więc
`data-i18n` nigdy by się na nich nie odpaliło: wyglądałoby poprawnie i nie robiło nic.
Angielski jest tu tym, czego można się spodziewać po kimś, kto kursu jeszcze nie otworzył,
tą samą decyzją co `"lang": "en-US"` w `manifest.webmanifest`. Nazwa kursu zostaje niemiecka (`Deutsch lernen`),
jak w szynie i w każdym języku interfejsu.

Pilnuje tego `node scripts/check_ogtags.mjs`: czy prefiks znaczników zgadza się z `homepage`,
czy plik obrazka leży na dysku i czy ma dokładnie 1200×630. Bramka chodzi w CI, bo zepsuty
podgląd widać wyłącznie w cudzym oknie rozmowy - żaden test nie robi się od tego czerwony,
a kurs działa dalej.

## Zabłąkany adres

`404.html` leży w katalogu głównym, bo stamtąd bierze go GitHub Pages. Dwie rzeczy w tym
pliku wyglądają na przeoczenie i są decyzją.

**Ani jednej ścieżki względnej.** Pages odpowiada tym plikiem na KAŻDY nieznany adres,
zachowując głębokość, o którą poprosił odwiedzający: `/lerne-deutsch/a/b/c/nic` dostaje
te bajty, a przeglądarka nadal uważa, że stoi w `/a/b/c/`. Względny `href` rozwiązałby się
więc względem katalogu, którego nie ma. Wszystko idzie od korzenia, spod prefiksu z pola
`homepage` w `package.json`, i tego pilnuje `node scripts/check_404.mjs`.

Cena jest realna: **otwarty przez `scripts/serve.mjs` ten plik przychodzi bez arkusza
stylów**, bo `/lerne-deutsch/` nie jest ścieżką w drzewie roboczym. To nie jest usterka.
Bramka czyta atrybuty zamiast ładować stronę, a `tests/dom/notfound.spec.js` przepisuje
prefiks przed otwarciem - i dopiero dzięki temu może sprawdzić rzecz najważniejszą:
że po przepisaniu arkusz NAPRAWDĘ się wczytuje, czyli że ścieżki wskazują na pliki,
a nie na prawdopodobnie wyglądające napisy.

**Pięć zdań wpisanych w plik, nie w słowniki.** Kurs wybiera język z `localStorage`, a do
tego potrzebny jest skrypt; ten projekt nie ma ani jednego wbudowanego i to jest własność
zadeklarowana w komentarzu nad CSP, nie preferencja. Nagłówek stoi po niemiecku, bo to jedyny
język, który mają wspólny wszyscy uczniowie. Te pięć wierszy jest poza `parity.mjs`
i nic nie powie, że rozjechały się z kursem - poza przeczytaniem ich.

## Informacja o prywatności

Trasa `#/privacy` (`assets/js/views-privacy.js`), nie okienko i nie sekcja w przewodniku:
dokument bez adresu nie da się podlinkować, a ten musi być osiągalny ze stopki każdego
ekranu, z Ustawień i z wklejonego komuś linku.

**Zdanie bez pokrycia nie wchodzi do tekstu.** Tekst źródłowy to `docs/PRIVACY.it.md`
(po włosku, bo w tym języku administrator podpisuje to, co dokument twierdzi), a każde
jego twierdzenie ma swój wiersz w `specs/004-lancio-pubblico/riscontri.md` razem
z poleceniem, które sprawdziło je na kodzie. Twierdzenia bez wiersza się nie łagodzi
i nie pisze w trybie przypuszczającym - się je usuwa. Działa to też w drugą stronę:
tam, gdzie pokrycie mówi rzecz niewygodną, informacja ją mówi. Trzy takie są: głos
wychodzący do producenta przeglądarki, kopie w pamięci guski i adres IP widziany przez
hosting.

**Adres i nazwisko stoją w jednym miejscu**, w `views-privacy.js`, i wchodzą do zdań jako
`{mail}` i `{name}`. Gdyby siedziały w słownikach, jeden z pięciu języków prędzej czy
później zostałby z nieaktualnym adresem i nikt by tego nie zobaczył. Tą samą drogą idą
nazwy przycisków (`{export}`, `{import}`, `{reset}`): pochodzą z kluczy `set.*`, więc nie
mogą rozjechać się z tym, co uczeń widzi w Ustawieniach.

**Wycofanie zgody na rozpoznawanie mowy jest częścią tej informacji, nie dodatkiem.**
`Consent.ustaw(false)` istniało w `consent.js` od początku i żaden widok go nie wołał:
jedynym sposobem na wycofanie było skasowanie całego profilu. Zdanie „możesz wycofać, kiedy
zechcesz" byłoby fałszywe w dniu, w którym je napisano, więc przełącznik w Ustawieniach
powstał razem z tekstem. Stoi przy pozostałych ustawieniach głosu, a nie na stronie
z informacją: informacja tłumaczy, Ustawienia działają.

## Silnik adaptacyjny

Dopisany w całości po pierwszym wydaniu kursu. Sedno: kurs zapamiętuje, co uczeń
pomylił, i sam mu to podsuwa.

- **Quaderno błędów** (`errors-key.js` + `errors.js`). Każda zła odpowiedź zakłada
  kartę z tagiem zagadnienia. Klucz karty to `id lekcji # firma treści # numer bliźniaka`
  — trzy części, bo w warstwie neutralnej całe `mcq` to `{ t: "mcq", a: 1 }` i sam skrót
  treści zderzyłby setki ćwiczeń, a numer porządkowy przesunąłby się przy pierwszej
  wstawce w środku lekcji. Firma liczy się WYŁĄCZNIE z pól neutralnych: cokolwiek z
  nakładki osierociłoby cały zbiór przy zmianie języka.
  Przechwytywanie idzie przez owinięcie `Ex.build` (`Errors.install`), nie przez
  trzynaście builderów: przy czternastym typie nie ma czego zapomnieć.
- **Drille z reguł** (`drills.js` + dwa leksykony). Siedem generatorów, funkcje czyste
  ziarna. Leksykon jest podzielony wedle przedmiotu: `drills-lex.js` (globalna `Lex`) trzyma
  liczebniki, godziny, daty i zaimki, a `drills-de.js` (globalna `LexDe`) rzeczowniki z rodzajem
  i liczbą mnogą, rodzajnik według przypadka, przyimki ze zrostami (`in` + `dem` → `im`) i
  pomocniczy czasownik Perfekt (czyta `VERB_TABLES.SEIN_VERBS`, więc `verbs-data.js` stoi przed
  nim). Odpowiedź i pytanie liczy ta sama funkcja, więc klucz nie rozjeżdża się z zadaniem.
  Zadania są **wyłącznie pisane**: wygenerowanego zdania nie ma w indeksie
  nagrań, więc `say` i typy `listen`/`speak` są zabronione i pilnowane testem.
- **Sesja dnia** (`views-today.js`), **test poziomujący** (`placement.js`),
  **pary minimalne** (`views-phonetics.js`), **czytanki** (`views-reading.js`),
  **pisanie** (`writing.js` + `views-writing.js`).

**Stan rośnie przez DOKŁADANIE, nie przez migrację.** `load()` nakłada zapis na
`defaultState()`, więc nowy kontener starszy profil dostaje pusty sam z siebie.
`SCHEMA` zostaje przy 2 i podnosi się **wyłącznie**, gdy zmienia się ZNACZENIE
istniejącego pola (tak było przy v1 → v2). Bump „na wszelki wypadek" odrzuciłby każdy
plik wyeksportowany przez ucznia do tej pory; `importState` przyjmuje `schema <= SCHEMA`
i dokłada migracje po drodze.

**Przy pełnej pamięci potarcie idzie od tego, co najmniej warte dla ucznia teraz**:
najpierw liczniki drilli, potem starsza połowa dziennika powtórek, na końcu karty
quaderno (wśród nich najpierw najlepiej opanowane). Nigdy postępów lekcji ani wypracowań —
tych uczeń nie odtworzy dalszą nauką. Karty błędów idą na koniec, bo w talii nie ma kart
„opanowanych": karta wypada z niej po `Errors.GRADUATE_REPS` (2) dobrych odpowiedziach,
więc każda, która została, to otwarta słabość. Dziennik czyta dziś tylko licznik nowych
słów z bieżącego dnia, a strojenie FSRS, dla którego istnieje, jeszcze nie powstało.
Pilnuje tej kolejności test w `tests/unit/state.test.mjs`.

**Kopia zapasowa: dwa pola, nie jedno.** Kurs nie ma konta ani synchronizacji, więc jedyną
kopią postępów jest plik, który uczeń sam zapisze. Co `BACKUP_EVERY` (10) UKOŃCZONYCH lekcji
`recordLesson` wystawia trwały komunikat z przyciskiem pobrania. Stan trzymają dwa pola
kontenera `backup`: `at` przesuwa **wyłącznie** zapisana kopia i znaczy „tyle postępów leży na
dysku ucznia", a `snoozed` przesuwa zamknięcie komunikatu i znaczy „nie teraz". Zlanie ich w
jedno pole sprawia, że zamknięcie komunikatu wygląda dla kursu jak zrobiona kopia i drugie
przypomnienie nie przychodzi nigdy. Bramka stoi w `recordLesson`, a nie w widoku końca lekcji,
bo `recordLesson` woła też ekran rozmów — ten sam powód, dla którego zgoda na mikrofon stoi
w `Audio2.listen`. `downloadBackup()` stawia znacznik PRZED serializacją, żeby wypuszczony
plik niósł już nową wartość i po odzyskaniu nie prosił od razu o następną kopię.

## Kontrola jakości

```bash
npm run lint                        # poprawność kodu (eslint, flat config, cztery bloki)
node scripts/validate.mjs           # duplikaty id, kompletność ćwiczeń, długość tekstów biblioteki, statystyki (domyślnie it)
node scripts/validate.mjs en        # to samo dla nakładki angielskiej
node scripts/parity.mjs             # czy każdy język ma ten sam kształt co włoski (wzorzec)
node scripts/check_precache.mjs     # czy guska wczyta wszystko, co ładuje index.html
node scripts/check_swversion.mjs [--napraw]   # czy nowe wydanie ma jak się ogłosić
node scripts/check_ogtags.mjs       # czy wysłany komuś link pokaże podgląd
node scripts/build_og.mjs           # przerysowuje obrazek podglądu (Chromium z testów DOM)
node scripts/check_404.mjs          # czy strona 404 działa tam, gdzie jest serwowana
node scripts/baseline.mjs           # liczby tego repozytorium, do tabeli Baseline niżej
node scripts/extract_strings.mjs    # lista zdań do nagrania (npm run audio:strings)
npm run audio:build                 # nagrania de-DE, tylko brakujące (uv run --script scripts/build_audio.py)
npm run audio:prune                 # sieroty mp3: domyślnie dry-run, kasuje dopiero --apply
npm run snapshot:target -- <ścieżka versione-statica>   # zapisuje scripts/porting-target.json (cel liczbowy portu)
npm run check:porting -- --unit <id> [--stage core,it,en,es,fr,pl,audio,review,human] [--curriculum]
npm run check:porting -- --level A1   # bramka fazy: wszystkie jednostki poziomu, pięć nakładek, recenzje
npm run review:lot -- --unit <id> --lang <it|en|es|fr|pl> [--dry-run]   # drugi sędzia partii
uv run --script scripts/build_audio.py --dry-run   # ile plików brakuje
node scripts/serve.mjs 8080         # serwer do testów, zawsze no-store
npm test                            # logika silnika, node:test w piaskownicy node:vm
npm run test:mutations              # czy testy widzą czerwone (197 mutacji, 24 pliki)
npm run test:dom                    # zachowanie w przeglądarce, Playwright
npm run test:all                    # obie suity; warunek zamknięcia każdej fazy
node scripts/coverage.mjs [--pelne] [--min 99]   # ile silnika wykonują testy jednostkowe
node scripts/badges.mjs --unit … --dom … --coverage …   # odznaki dla strony profilu
```

Wszystkie te bramki chodzą też same, przy każdym `push`, z
`.github/workflows/ci.yml` — od najtańszej do najdroższej, żeby błąd w danych
zgłosił się w sekundach, a nie po minucie testów w przeglądarce.

`badges.mjs` bramką nie jest i niczego nie sprawdza: czyta raporty trzech
przebiegów powyżej (`reports/`, poza repozytorium) i zapisuje z nich
`badges/test-badge.json` oraz `badges/coverage-badge.json`, które strona
profilu (github.com/AndreaBonn) czyta jako endpointy shields.io. W CI stoi
po testach, a commit z odznakami idzie wyłącznie przy `push` na `main`.
Liczba na odznace to testy jednostkowe RAZEM z DOM, bo dwie suity
odpowiadają za dwie połowy jednego silnika; pokrycie zostaje tym, co mierzy
`coverage.mjs`, czyli pokryciem jednostkowym. Raport, którego nie da się
sparsować, kończy się kodem 1: szara odznaka „N/A" na zielonym buildzie to
awaria, po którą nikt nie sięgnie.

**`npm run lint` nie pilnuje stylu, tylko poprawności.** Reguł kosmetycznych nie
ma i nie należy ich dodawać: formatowanie tego repozytorium jest spójne bez
automatu, a lista zakazów zamieniłaby bramkę w szum. Konfiguracja ma pięć
bloków, bo pliki mają pięć natur (skrypty przeglądarki łączone globalami,
guska z `self`, moduły Node w `scripts/`, CommonJS Playwrighta, którego wnętrze
`page.evaluate` wykonuje się w przeglądarce, i sam `scripts/build_og.mjs`, który
ma tę samą naturę co poprzedni, a inną składnię: moduł z await na górnym
poziomie, więc do tamtego bloku nie wchodzi). Piąty blok wymienia jeden plik,
nie `scripts/**`: pozostałe dziewiętnaście skryptów nigdy nie dotyka
przeglądarki i rozdanie im `document` zamieniłoby tam literówkę w kod, który
wygląda na działający. Uwaga na środowisko: jeśli wynik
mówi `ESLint: 6.4.0`, to odezwał się eslint systemowy, a nie ten z projektu —
wtedy `./node_modules/.bin/eslint .`.

**Zależności są wyłącznie deweloperskie.** `package.json` istnieje dla testów;
`index.html` nie wczytuje z niego niczego, aplikacja nadal startuje z `file://`
bez żadnego pakietu. `npm install` jest potrzebny do uruchomienia testów, nie kursu.

Baseline (do porównania, gdy coś zacznie znikać). **Pierwsze osiem wierszy wypisuje
`node scripts/baseline.mjs`**: przepisanie tej sekcji to skopiowanie jego wyniku, a
zauważenie, że zwietrzała, to `diff`. Cztery ostatnie wiersze liczy się przez
uruchomienie suity, bo przebieg testu to nie to samo co wywołanie `test(` policzone
w pliku, i dlatego każdy z nich niesie swoje własne polecenie.

| Co | Ile | Polecenie |
|---|---|---|
| Jednostki / lekcje / ćwiczenia | 46 / 215 / 2248 | `node scripts/baseline.mjs` |
| Pozycje słownika / rozmowy / hasła gramatyczne | 2024 / 16 / 55 | `node scripts/baseline.mjs` |
| Czytanki / zadania pisane / zbiory par minimalnych | 24 / 6 / 4 | `node scripts/baseline.mjs` |
| Biblioteka: teksty / zdania / słowa | 9 / 335 / 5032 | `node scripts/baseline.mjs` |
| Typy ćwiczeń obecnych w danych | 13 | `node scripts/baseline.mjs` |
| Nagrania | 5895 plików mp3, 86 MiB bajtów; 5895 skrótów w indeksie | `node scripts/baseline.mjs` |
| Klucze interfejsu na język | 991 × 6 języków | `node scripts/baseline.mjs` |
| Kroje pisma | 10 plików woff2 w assets/fonts/, 202 KB | `node scripts/baseline.mjs` |
| Pliki silnika | 84 w assets/js/, 17911 linii | `node scripts/baseline.mjs` |

Trzy rzeczy, których tabela nie mieści, a które trzeba przeczytać razem z nią.
Wszystkie trzynaście typów ćwiczeń stoi w danych, ale `truefalse` (27 wystąpień) wyłącznie
w `readings.js`. Kroje są na licencji OFL. **Nagrania liczą się w BAJTACH, nie w zajętości
dysku**: `du` mówi 45 MB, bo pliki mają średnio 11 KB przy blokach po 4 KB, a progi
ADR-010 są postawione na bajtach i tak trzeba je czytać.

Poprzednia wersja tej sekcji mówiła „12 typów, `truefalse` nie występuje w kursie" oraz
„29 testów jednostkowych, 17 DOM". Potem, już po poprawce, mówiła „12 czytanek", kiedy
było ich 24. Za każdym razem zdanie było prawdziwe w dniu, w którym je napisano, i
przestawało być bez niczyjej decyzji. Ręczna poprawka tego nie leczy, bo następna wersja
zwietrzeje tak samo — dlatego liczby wypisuje teraz skrypt, a nie pamięć.

`coverage.mjs` mierzy, ile silnika naprawdę wykonują testy jednostkowe — wbudowane
`--experimental-test-coverage` pokazuje tu 100% i jest to liczba bez treści, bo pliki
silnika wchodzą przez `node:vm` i licznik ich nie widzi. Próg w CI (99) jest po to, żeby
refaktor, który po cichu wypina przetestowaną gałąź z suity, zatrzymał się tam, a nie
przeszedł na zielono. Osiem linii, których nie pokrywa i nie ma pokryć: `apply(root)`
w `i18n.js` (przepisywanie napisów w gotowym HTML — sprawdzają je testy DOM na każdym
ekranie), gałąź obiektowa w serializatorze `errors-key.js` (żadne pole ćwiczenia nie
niesie dziś obiektu) i awaryjny imperfekt w `verbs.js` dla wpisu `IRR` bez własnej
tabeli. Trzy deklaracje, nie trzy przeoczenia.

`mutations.mjs` odpowiada na pytanie, na które pokrycie nie odpowiada: **czy ktoś tę linię
sprawdza**. Pokrycie mówi, że linia się wykonała, a wykonanie nie jest sprawdzeniem —
`assert.ok(!out.includes("js-play"))` przechodzi przez cały generator także wtedy, gdy
generator nie produkuje niczego, i ma przy tym 100% pokrycia. Bramka psuje po jednej
decyzji w silniku (197 mutacji w 24 plikach: `cils-html.js`, `cils.js`, `cils-report.js`,
`cils-run.js`, `writing.js`, `lemma.js`, `lemma-morf.js`, `pwa-rules.js`, `pwa.js`, `llm-rules.js`,
`llm-providers.js`, `llm-prompts.js`, `retention-rules.js`, `ics.js`, `chat-rules.js`, `store.js`,
`flash-rules.js`, `flash-run.js`, `flash-modes.js`, `srs.js`, `drills-lex.js`, `drills.js`,
`drills-de.js` i `verbs.js`)
i wymaga, żeby wskazany
plik testów stał się czerwony. Trzy asercje napisane w dniu jej powstania okazały się
puste właśnie tak: pusty blok audio wchodzący do sekcji czytania, `cils-h` łapiące
`cils-hint`, `cils.limit` łapiące `cils.limitLabel`.

Trzy rzeczy, które trzeba o niej wiedzieć:

- **Zasięg jest wąski i zadeklarowany.** Dwadzieścia cztery pliki z osiemdziesięciu czterech. „197/197"
  nie znaczy „silnik sprawdzony", znaczy „te 197 decyzji sprawdzonych". Nowy plik z czystymi funkcjami
  to dobry moment na dopisanie wiersza; obowiązku pokrycia całego silnika nie ma.
- **Fragment `z` musi występować w pliku dokładnie raz.** Zero wystąpień (tabela zgniła po
  refaktorze) i wiele wystąpień kończą się błędem, nie ostrzeżeniem: mutacja, która po
  cichu trafia w pierwsze z trzech miejsc, mierzy co innego, niż mówi jej opis.
- **Nie dotyka plików w drzewie roboczym.** Zmutowana kopia leży w katalogu tymczasowym,
  a piaskownica czyta ją przez `LINGUAI_PODMIANA` (`_harness.mjs`). Pierwsza wersja
  mutowała plik w miejscu i przywracała go w `finally` z uchwytem na SIGINT — uchwyt był
  bezużyteczny, bo bramka jest w całości synchroniczna i pętla zdarzeń nie dochodzi do
  głosu przed jej końcem, a samo jego zarejestrowanie wyłączyło domyślne ubicie procesu,
  więc Ctrl+C przestawał ją zatrzymywać.

`parity.mjs` jest bramką dla nowego języka (wzorzec: `it`). Nakładki łączą się z warstwą neutralną **po indeksie**,
więc tablica krótsza o jeden element niczego nie wywraca: jedno ćwiczenie po cichu zostaje w
poprzednim języku. Skrypt porównuje kształt (klucze i długości, nie treść) każdej nakładki z włoską
i kończy się kodem 1 przy różnicy.

### Język ukryty: pisany na `main`, widoczny dopiero na końcu (specs/009-lingua-russa)

**Lista języków istnieje w jednym miejscu**: `LANGS` w `assets/js/i18n.js`. Skrypty i testy
czytają ją przez `scripts/languages.mjs` (`ALL`, `RELEASED`, `LOCALES`, `isHidden`), który
uruchamia `i18n.js` w `node:vm`. Wcześniej osiem kopii `["it", "en", "es", "fr", "pl"]` leżało
po skryptach i testach, a kopia, która nie zna nowego języka, nie pada: liczy go jako nieobecny,
co wygląda jak zero błędów.

**Wpis z `hidden: true`** (dziś żaden; `ru` był nim do wydania, specs/009-lingua-russa) to język w trakcie pisania. `I18n.LANGS` zawiera tylko
widoczne i to czytają przełączniki (`app.js`, `views-welcome.js`); `I18n.ALL_LANGS` zawiera
wszystkie. `pickLang` pomija ukryte, więc rosyjska przeglądarka nie otworzy kursu z pustymi
objaśnieniami, a do pracy wystarczy zapisany profil z `settings.lang = "ru"`. **Udostępnienie
to usunięcie jednej właściwości** i nic więcej.

Bramki traktują język ukryty tak:

- `parity.mjs` bez argumentu bierze katalogi **i** `ALL`. Brakujący plik języka ukrytego
  wypisuje jako `pending: <plik>` i kończy się kodem 0, a pliki obecne porównuje tak samo
  surowo jak każde inne. Po usunięciu `hidden` brakujący plik znów jest błędem.
- `check_porting.mjs` przyjmuje język ukryty w etapach jednostek i modułów (`--stage ru`),
  ale `--level` bez `--stage` i `--all` sprawdzają tylko `RELEASED`. Cel fałszywych przyjaciół
  dla języka, którego kurs włoski nie miał, stoi w `scripts/own-target.json` (`interference`)
  i nie może nadpisać celu z upstreamu.
- Etap `human-<lang>` (`scripts/porting-human.mjs`) czyta `<id>-human-<lang>.md` i wymaga
  wierszy `ESITO:` i `REVISORE:`: język dopisany po recenzji kursu ma własną próbkę, a jego
  autorem jest model, więc recenzent musi być nazwany (albo `in attesa`).
- Testy interfejsu i lista `UI` w `_harness.mjs` biorą język ukryty, gdy tylko istnieje jego
  `ui-<lang>.js`.

Do testów w przeglądarce służy `scripts/serve.mjs`, nie `python3 -m http.server`.
Ten drugi trzyma stare skrypty mimo zmian na dysku, więc strona pokazuje nieprawdę,
a błędu szuka się w kodzie, który już jest poprawiony. `serve.mjs` odpowiada zawsze
z `Cache-Control: no-store` i nie wychodzi poza katalog projektu.

Suity testowe pilnują rzeczy, których żaden z powyższych skryptów nie widzi. Wspólny
mianownik: każda z nich broni przed awarią, która NIE wywraca kursu — bo te, które go
wywracają, widać bez testu.

- `tests/unit/` — stan i cała logika, która nie dotyka DOM-u. Silnik wjeżdża do
  `node:vm` tym samym wzorcem, co w `validate.mjs`; czas i `localStorage` są
  podstawione, bo `save()` jest zdebouncowane na 180 ms, a pełnej kwoty nie da
  się wywołać inaczej.
  Piaskownica (`tests/unit/_harness.mjs`) udaje dokładnie tyle przeglądarki, ile
  trzeba, żeby przejść gałąź, której inaczej nie da się przejść: uchwyty zdarzeń
  (`el.fire("click")`), kolejkę wstrzykiwanych skryptów (`box.settleScripts`),
  syntezator i odtwarzacz (`voices`, `zachowaniePlay`, `brakSyntezy`),
  rozpoznawanie mowy (`brakRozpoznawania`, `startRzuca`), adres z `hashchange`,
  ustaloną datę (`now` — passa liczy się po dniach) oraz pobieranie pliku
  (`box.pobrania`). Każda z tych atrap ma powód wypisany przy niej.
- `tests/unit/recordings.test.mjs` — zgodność skrótów z Pythonem. Nazwa nagrania
  liczy się dwa razy, w dwóch językach; rozjazd nie daje błędu, tylko cichy zjazd
  na syntezę systemową. Test sprawdza wszystkie zdania z
  `scripts/audio-strings.json` wobec **plików na dysku**, a nie wobec drugiej
  implementacji skrótu.
- `tests/unit/audio.test.mjs` — kaskada nagranie → synteza → cisza i bramka zgody
  przed rozpoznawaniem mowy. To jedyne miejsce, z którego coś opuszcza
  przeglądarkę ucznia, więc odmowa i brak zgody mają tu swoje testy.
- `tests/dom/exercises.spec.js` — kontrakt: `onDone(ok)` woła się **dokładnie raz** dla
  każdego z 14 typów. Na tym opiera się licznik postępu: drugie wywołanie niczego
  nie wywraca, tylko po cichu zawyża wynik.
- `tests/dom/exercises-grading.spec.js` — WERDYKT: każdy typ przechodzi dwa razy, raz
  z odpowiedzią dobrą, raz ze złą. Kontrakt wyżej przepuszcza builder, który każdą
  odpowiedź uznaje za błędną: to nadal „dokładnie raz".
- `tests/dom/routes.spec.js` — każda trasa ma zarejestrowany widok. Router przy braku
  widoku pokazuje ścieżkę nauki zamiast paść (`router.js`), więc zapomniany `<script>`
  wygląda jak działający kurs z jedną pozycją menu prowadzącą gdzie indziej.
- `tests/dom/contrast.spec.js` — kontrast liczony **przez przeglądarkę**, w obu
  motywach. Paleta jest w OKLCH, a zewnętrzne narzędzia a11y czytają
  `oklch(0.31 0.035 350)` jako trójkę RGB i wypisują kanał „350": ich wynik jest
  artefaktem parsera, nie pomiarem. Tutaj kolor idzie na canvas 1×1 i wraca jako
  sRGB, więc konwersję robi silnik i próg jest prawdziwy. Ten gate złapał
  obramowanie zakładki przy 1.58:1 i licznik przy 2.58:1.

### Cykl partii treści i drugi sędzia (D8)

Kurs jest portowany partiami (jednostka × język). `scripts/check_porting.mjs` porównuje
stan z celem z `scripts/porting-target.json` (37 jednostek, 170 lekcji, rozkład ćwiczeń
w tolerancji ±15%) etapami `core`, `it`, `en`, `es`, `fr`, `pl`, `audio`, `review`, `human`.
`scripts/review_lot.mjs` oddaje partię **drugiemu modelowi** (`codex exec`, limit 180 s) i
zapisuje werdykt `pass`/`fail` z uwagami w `specs/german-course/reviews/<jednostka>-<język>.json`.
**Werdykt jest związany z hashem paczki** (`bundleHash`, `review-bundle.mjs`): każda późniejsza
zmiana plików partii unieważnia go (`stale verdict`) i `check_porting.mjs --stage review` robi
się czerwony, więc `pass` sprzed edycji nie przechodzi. Sędzia może potwierdzić błąd wspólny
obu modeli (rodzaj zapożyczeń, rekcja przyimków, rejestr C1-C2), dlatego jednostki B2-C2
mają dodatkowo etap `human` (próbka sprawdzona przez człowieka). `--dry-run` drukuje rozmiar
paczki i skrót promptu bez wołania modelu.
Recenzja pojedynczego pliku (`--file`) nakładki `data/i18n/<lang>/<nazwa>.js` dołącza do paczki warstwę neutralną `data/core/<nazwa>.js` (pole `neutral`) i zapisuje werdykt pod nazwą `i18n-<nazwa>-<lang>.json`, więc nie nadpisuje werdyktu pliku neutralnego o tej samej nazwie; `--lang` musi być równy `<lang>` ze ścieżki, nakładka bez pliku neutralnego jest odrzucana, a kontekst o czasownikach dostają tylko pliki `verbs*` i `irr.js`.

`validate.mjs` uruchamia prawdziwe pliki danych w piaskownicy `node:vm` i scala je **tym samym**
`assets/js/i18n-merge.js`, którego używa przeglądarka — sprawdza więc dane po scaleniu, nie ich kopię.
Kończy się kodem 1 przy błędzie, nadaje się do CI.

`extract_strings.mjs` czyta **wyłącznie `data/core/`**. To nie oszczędność, tylko dowód: gdyby
wypowiadany napis mógł mieszkać w nakładce, ten skrypt by go tam nie znalazł. Nagrania nie zależą
od języka wyjaśnień i dopisanie języka nie wymaga generowania ani jednego mp3.

## Silnik wspólny: najpierw upstream

Usterka w silniku, który dzielą oba kursy (nie w treści niemieckiej), jest naprawiana **najpierw w
`versione-statica`**, w osobnym worktree na gałęzi `fix/<opis>` (nigdy w jego głównym checkoucie,
nigdy z pushem), a tutaj trafia przez cherry-pick z remote'a `upstream`. Poprawka zrobiona tylko
tu rozjeżdża silniki i następny cherry-pick z upstreamu ją zderzy z wersją „oryginalną".
Treść, tabele czasowników i wszystko, co niemieckie, żyje tylko w tym repozytorium.

## Czego nie zmieniać bez powodu

- **Kontrastywność wyjaśnień.** Uwagi „w twoim języku jest inaczej” to główna wartość kursu wobec
  Duolingo. Bloki `{contrast:...}` i `{trap:...}` istnieją właśnie po to i są **pisane pod konkretny
  język**, nie tłumaczone z polskiego. Przetłumaczona dosłownie uwaga o polskiej deklinacji jest dla
  Amerykanina poprawna i bezużyteczna naraz.
- **Próg 70%** zaliczenia lekcji (`Core.recordLesson`). Zmiana rozjeżdża opisy w treści lekcji.
- **Kolejność jednostek.** Gramatyka jest kumulatywna: A2 zakłada opanowanie A1, B1 zakłada A2.
- **Klucz `localStorage`** (`linguai.tedesco.v1`) i pole `schema` (2; start bez migracji, bez importu kluczy włoskich). Zmiana schematu wymaga
  podniesienia numeru **i napisania migracji** w `core.js`, inaczej stare zapisy wczytają się
  w niespójnym stanie. Migracja v1 → v2 (przekluczowanie fiszek na samo pole `it`) jest tam wzorem. Klucze LLM (`linguai.llm.v1`) są wspólne z kursem włoskim: ten sam origin.
- **Klucz fiszki to samo pole `it` (niemieckie słowo).** Gdyby wchodziło w niego tłumaczenie, zmiana języka wyjaśnień
  osierociłaby całą talię: to samo słowo, inny klucz, harmonogram powtórek do wyrzucenia.
