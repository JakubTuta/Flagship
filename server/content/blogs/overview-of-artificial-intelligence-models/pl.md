> **To artykuł historyczny.** Opisuje rozwój modeli językowych AI od 2017 roku do końca 2025 i jest świadomie napisany w czasie przeszłym. Nazwy modeli, wersje, okna kontekstowe i ceny zmieniają się co kilka tygodni — nic tutaj nie jest poradą, którego modelu używać dzisiaj. Aktualne informacje znajdziesz wyłącznie w dokumentacji producentów, do której linki są na końcu artykułu. Ostatni przegląd: lipiec 2026.

## Po co patrzeć w przeszłość?

Sztuczna inteligencja to jedna z najszybciej rozwijających się dziedzin technologii, a ta szybkość ma skutek uboczny: prawie wszystko, co napisano o „najlepszym modelu", jest nieaktualne w ciągu kilku miesięcy. Nie starzeje się natomiast sam kształt tej historii — czyli które pomysły faktycznie popchnęły dziedzinę do przodu i dlaczego.

Właśnie temu służy ten artykuł. Zamiast porównywać dzisiejsze modele, przechodzi przez kolejne generacje, które doprowadziły nas do tego miejsca, pokazuje co każda z nich zmieniła i które z tych zmian okazały się trwałe. Jeśli chcesz zrozumieć, *dlaczego* współczesne modele zachowują się tak, jak się zachowują, ta historia będzie bardziej przydatna niż jakakolwiek tabela z benchmarkami.

## Moment Transformera (2017)

Pojęcie „sztuczna inteligencja" pochodzi z lat 50. XX wieku, ale architektura stojąca za każdym współczesnym modelem językowym pojawiła się w jednej publikacji.

W 2017 roku zespół badaczy z Google opublikował pracę *„Attention Is All You Need"*, przedstawiając architekturę **Transformer**. Jej kluczowym pomysłem był mechanizm uwagi *(attention)*: zamiast przetwarzać tekst wyłącznie sekwencyjnie, model uczy się, które fragmenty wejścia są najważniejsze dla której części wyjścia — i może to robić dla całego wejścia równolegle.

Wynikły z tego dwie konsekwencje i obie miały ogromne znaczenie:

- **Trening dało się zrównoleglić**, czyli skalować wraz ze sprzętem w sposób niedostępny wcześniejszym architekturom rekurencyjnym.
- **Długi kontekst stał się wykonalny**, więc modele mogły łączyć słowa odległe od siebie w dokumencie.

Każda rodzina modeli w tym artykule — BERT, GPT, Claude, Gemini, Llama — jest zbudowana na tym fundamencie. Jeśli masz przeczytać jedną publikację z tej epoki, przeczytaj tę.

## 2018–2019: BERT, GPT-2 i hipoteza skalowania

Rok 2018 przyniósł dwa wydarzenia, które podzieliły dziedzinę na dwa użyteczne kierunki.

**BERT od Google** był zaprojektowany do *rozumienia* tekstu. Czytał wejście w obu kierunkach jednocześnie, co czyniło go doskonałym do klasyfikacji, rankingowania wyników wyszukiwania i odpowiadania na pytania. Był po cichu jednym z najszerzej wdrożonych komercyjnie modeli swojej epoki — trafił do wyszukiwarki Google.

**Seria GPT od OpenAI** poszła w drugą stronę: była zaprojektowana do *generowania* tekstu, przewidując jeden token po drugim. To podejście z początku wydawało się bardziej ograniczone, a okazało się znacznie bardziej ogólne.

Następnie w 2019 roku **GPT-2** pokazał coś niewygodnego i ważnego: powiększenie tej samej architektury i podanie jej większej ilości danych dawało lepsze wyniki w zadaniach, do których nikt jej celowo nie trenował. Nazwano to hipotezą skalowania i to ona wyznaczyła kierunek branży na kolejne pięć lat.

## 2020–2022: GPT-3 i moment ChatGPT

**GPT-3** (2020) był momentem, w którym skala przestała być akademicką ciekawostką. Ze 175 miliardami parametrów potrafił wykonywać zadania na podstawie samego opisu i kilku przykładów w promptcie — bez ponownego trenowania. Ta zdolność, *uczenie w kontekście (in-context learning)*, jest powodem, dla którego prompting w ogóle stał się umiejętnością.

Ale GPT-3 było API dla programistów. Większość ludzi nigdy go nie dotknęła.

Zmiana przyszła w **listopadzie 2022 wraz z ChatGPT** — interfejsem czatu zbudowanym na GPT-3.5. Sama zdolność modelu nie była radykalnie nowa; nowe było *opakowanie*. Postawienie przed modelem zwykłego pola tekstowego przeniosło AI z tematu badawczego do narzędzia używanego przez setki milionów ludzi do pisania, programowania, nauki języków i codziennego rozwiązywania problemów. To do dziś najczystszy przykład z najnowszej historii technologii na to, że interfejs ma znaczenie równe możliwościom.

Dwie techniki z tego okresu warto znać, bo wciąż kształtują zachowanie modeli:

- **Instruction tuning** — trenowanie modelu tak, by wykonywał polecenia, a nie tylko kontynuował tekst.
- **RLHF** *(Reinforcement Learning from Human Feedback)* — wykorzystanie ludzkich ocen preferencji do kształtowania tego, które odpowiedzi model preferuje. To dlatego modele są domyślnie pomocne i uprzejme, i również dlatego czasem zbyt łatwo się z nami zgadzają.

## 2023–2025: boom modeli

Po ChatGPT dziedzina przeszła od kilku poważnych laboratoriów do zatłoczonego rynku. To okres, w którym pytanie „którego modelu użyć?" stało się naprawdę trudne — i jednocześnie okres, którego szczegóły zestarzały się najszybciej.

### OpenAI: GPT i modele rozumujące

OpenAI robiło w tym czasie dwie rzeczy równolegle.

**Linia GPT** stała się multimodalna — najpierw obrazy, potem dźwięk i wideo — i sukcesywnie dostawała większe okna kontekstowe. To byli generaliści: płynni, szybcy, dobrzy w pisaniu i rozmowie.

**Seria „o"** (o1, o3, o4-mini) była ciekawszym odejściem od schematu. To były modele *rozumujące*: zamiast odpowiadać od razu, generowały wewnętrzny łańcuch myśli, sprawdzały alternatywy i weryfikowały własną pracę przed odpowiedzią. Były wolniejsze i droższe, i znacząco lepsze w matematyce, programowaniu i logice wielokrokowej.

Ten podział — szybki generalista kontra rozważny rozumujący — był definiującym sporem architektonicznym tej epoki. Rozstrzygnął się w ciekawy sposób: zamiast wypuszczać dwie osobne linie modeli, producenci wbudowali rozumowanie w pojedyncze modele, które same decydują, *ile* myśleć w zależności od trudności zapytania.

### Google Gemini: multimodalność i długość kontekstu

Gemini pojawił się w grudniu 2023, a Google oparło się na dwóch przewagach.

Pierwszą była **natywna multimodalność**. Tam gdzie GPT miał modele tekstowe, które później dostały wzrok, Gemini od początku był trenowany jednocześnie na tekście, obrazach, dźwięku i wideo — więc łączenie ich w jednej analizie było naturalne, a nie doklejone.

Drugą był **rozmiar okna kontekstowego**. Gemini dobił do około miliona tokenów znacznie przed konkurencją, co uczyniło „wklej cały codebase" albo „przeanalizuj tę całą książkę" realnym sposobem pracy zamiast ćwiczenia w dzieleniu tekstu na kawałki.

Google spopularyzowało też **Mixture-of-Experts (MoE)** w modelach głównego nurtu: zamiast uruchamiać całą sieć dla każdego tokenu, MoE kieruje każde zapytanie przez podzbiór wyspecjalizowanych podsieci. Praktyczny efekt to model o dużej łącznej liczbie parametrów, którego uruchomienie kosztuje znacznie mniej, niż ta liczba sugeruje. MoE jest dziś niemal powszechne na czele stawki.

![Porównanie modelu Gemini 2.5 Pro z innymi flagowymi modelami w rankingu LMArena, stan z 2025 roku](https://files.jtuta.cloud/public/portfolio/blogs/QytUFpb68boQeP4LyNkIOoO7b4nqyj.webp)

*Artefakt epoki: ranking LMArena tak, jak wyglądał w 2025 roku. Każdy model z tego zrzutu ekranu został już zastąpiony — co dokładnie pokazuje, ile warte są migawki z benchmarków.*

### Anthropic Claude: bezpieczeństwo jako decyzja architektoniczna

Anthropic został założony w 2021 roku przez byłych badaczy OpenAI, a jego modele pojawiły się w 2023 z wyraźnie odmiennym podejściem do treningu: **Constitutional AI**.

Zamiast opierać się wyłącznie na ludzkich ocenach preferencji, Claude był trenowany względem jawnego, zapisanego zestawu zasad — „konstytucji" — którą wykorzystywał do krytykowania i poprawiania własnych odpowiedzi. Celem było ograniczenie odpowiedzi szkodliwych lub nieuczciwych bez potrzeby, by człowiek oznaczał każdy możliwy przypadek błędu.

Linia Claude ustabilizowała się na trzypoziomowym schemacie nazw, który okazał się trwały: **Haiku** (szybki i tani), **Sonnet** (zbalansowany koń roboczy) i **Opus** (najmocniejszy). W latach 2024–2025 Claude wyrobił sobie wśród programistów konkretną reputację w generowaniu kodu i w dokładnym wykonywaniu długich, szczegółowych instrukcji — i tak trafił do dużej części narzędzi deweloperskich.

### Modele open source: presja od dołu

Najbardziej niedocenianym wydarzeniem tego okresu było to, że modele o otwartych wagach stały się naprawdę konkurencyjne.

- **Llama od Meta** sprawiła, że mocne otwarte wagi stały się normą, i zasiała ogromny ekosystem fine-tunów oraz narzędzi do lokalnej inferencji.
- **Mistral AI** dowiódł, że europejskie laboratorium potrafi konkurować na czele stawki, z naciskiem na małe modele bijące powyżej swojej wagi.
- **DeepSeek** był szokiem tego okresu: chińskie laboratorium wypuszczające modele rozumujące blisko czoła stawki za ułamek oczekiwanego kosztu treningu, na permisywnej licencji.
- **Qwen** (Alibaba) dostarczył szerokie, wielojęzyczne rodziny na permisywnych licencjach, które stały się domyślnym punktem startu dla wielu wdrożeń self-hosted.

Efekt strategiczny miał większe znaczenie niż jakikolwiek pojedynczy model. Otwarte wagi nałożyły sufit na to, ile zamknięci producenci mogli liczyć za średni poziom możliwości, i uczyniły self-hosting realną opcją dla zespołów z ograniczeniami prywatności, kosztu lub opóźnień.

## Co faktycznie zmieniało się między generacjami

Jeśli zdjąć numery wersji, większość postępu wyjaśnia ta sama garść przełomów:

| Przełom | Co zmienił |
|---|---|
| **Transformer + attention** (2017) | Umożliwił zrównoleglenie treningu i długi kontekst — fundament wszystkiego, co przyszło później |
| **Skalowanie** (2019–2020) | Większe modele na większych danych radziły sobie z zadaniami, do których nikt ich nie trenował |
| **Instruction tuning + RLHF** (2022) | Zamieniło predyktory tekstu w asystentów wykonujących polecenia |
| **Interfejsy czatu** (2022) | Przeniosło AI z API do produktu masowego |
| **Multimodalność** (2023–2024) | Jeden model obsługujący tekst, obraz, dźwięk i wideo zamiast osobnych modeli specjalistycznych |
| **Długi kontekst** (2024) | Całe repozytoria i książki jako wejście, a nie starannie pocięte fragmenty |
| **Mixture-of-Experts** (2024–2025) | Duża łączna pojemność za ułamek kosztu inferencji |
| **Modele rozumujące** (2024–2025) | Modele wydające moc obliczeniową na rozważanie przed odpowiedzią — duży zysk w matematyce, kodzie i logice |
| **Narzędzia i agenci** (2025) | Modele wywołujące zewnętrzne narzędzia i działające, a nie tylko produkujące tekst |

To są trwałe wnioski. Zwróć uwagę, że żaden z nich nie jest nazwą modelu.

## Jak sprawy wyglądają teraz (lipiec 2026)

Krótko i z wyraźnym ostrzeżeniem, że ta sekcja zdezaktualizuje się szybciej niż większość pozostałych części artykułu:

- **OpenAI** wypuszcza rodzinę **GPT-5.6**, podzieloną na poziomy możliwości, a nie na osobną linię rozumującą. Starsza seria „o" jest wycofywana.
- **Google** wypuszcza **Gemini 3.x**, a Gemini 4 według doniesień jest w fazie pre-treningu.
- **Anthropic** wypuszcza rodzinę **Claude 5** — poziomy Opus, Sonnet i Haiku, z rozumowaniem wbudowanym w model, a nie wystawionym jako osobny model.
- **Modele o otwartych wagach** od Qwen, DeepSeek, GLM, Llama i Mistral pozostają konkurencyjne w szerokim zakresie zadań, coraz częściej na permisywnych licencjach MIT lub Apache-2.0.

Najwyraźniejszym trendem strukturalnym od 2025 roku jest zniknięcie podziału na „model rozumujący" i „model czatowy". Współczesne modele same decydują wewnętrznie, ile rozważania zasługuje dane zapytanie, co zdejmuje z programistów wybór, który wcześniej musieli podejmować ręcznie.

## Jak korzystać z takiej historii

Jeśli przyszedłeś tu po rekomendację modelu, uczciwa odpowiedź jest taka, że żaden artykuł nie da ci takiej, która pozostanie poprawna. Możesz natomiast zrobić co innego:

1. **Sprawdź dokumentację producenta.** To jedyne źródło aktualizowane tego samego dnia co modele. Linki do wszystkich trzech są poniżej.
2. **Porównuj na własnym zadaniu, nie na leaderboardzie.** Publiczne benchmarki są słabym przybliżeniem tego, czy model poradzi sobie z *twoimi* promptami, twoją dziedziną i twoimi przypadkami skrajnymi.
3. **Założ, że nazwy poziomów przetrwają numery wersji.** „Szybki i tani / zbalansowany / najmocniejszy" to stabilny kształt u wszystkich producentów od lat, mimo że modele pod tymi etykietami zmieniają się bez przerwy.
4. **Patrz na przełomy, nie na premiery.** Wypełnienie tabeli powyżej zajęło dziewięć lat. Pojedyncze premiery modeli mają znacznie mniejsze znaczenie niż zmiany strukturalne, które czasem reprezentują.

Wszystkie modele z tego artykułu są już przedawnione. Powody, dla których miały znaczenie — nie są.
