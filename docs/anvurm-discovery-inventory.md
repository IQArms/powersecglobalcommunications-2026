# ANVURM Discovery Inventory

## Hatókör és módszer

Ez a dokumentum a jelenleg implementált `powersecglobalcommunications` storytelling alkalmazás tényszerű inventoryja. Nem redesign, nem refaktor és nem framework-javaslat.

Vizsgált fő források:

- `components/story/story-app.tsx`
- `components/story/screens/*.tsx`
- `components/story/language-provider.tsx`
- `components/story/language-switch.tsx`
- `lib/i18n/index.ts`
- `lib/i18n/en.ts`
- `lib/i18n/hu.ts`
- `components/story/phone/*.tsx`

### Besorolási kulcs

- **Framework-compatible:** közvetlenül megfelel a dokumentált Story Engine / Content / Theme / CTA határoknak.
- **Requires adaptation:** a viselkedés újrahasznosítható, de az implicit vagy komponensbe égetett megvalósítást explicit story-adattá, theme-adattá, CTA-definícióvá vagy adapterré kell alakítani.
- **Requires engine change:** a jelenlegi behavior nem írható le a dokumentált engine-képességekkel, ezért általános engine capability hiányzik.

Az utóbbi két kategória a frameworkhöz viszonyított osztályozás, nem hibajelentés.

## 1. Teljes képernyő-inventory és képernyősorrend

A `StoryApp` a következő 11 lépést definiálja:

```text
welcome → choose → works → collapse → human → another → restored → reflection → final → compare → solutions
```

Az alkalmazás induláskor a `welcome` lépésen áll, a scenario alapértéke `blackout`, a `collapse` animáció teljesülési állapota pedig hamis.

| # | Screen ID | Implementáció | Purpose | Inputs | Outputs / állapot | CTA használat | Átmeneti szabály | Besorolás |
|---:|---|---|---|---|---|---|---|---|
| 0 | `welcome` | `WelcomeScreen` | A story bemutatása és indítása. Hero phone kép, cím, két bevezető szöveg és időtartam jelenik meg. | Aktív locale, welcome dictionary, hero asset. | Start esemény. | `Start` gomb. | Start → `choose`. | Requires adaptation |
| 1 | `choose` | `ChooseScreen` | Helyzet/scenario kiválasztása. | Aktív locale, 5 scenario ID és 5 scenario image. | Kiválasztott `ScenarioId`, `collapseDone=false`. | Bármely scenario → `works`. | Requires adaptation |
| 2 | `works` | `WorksScreen` | A kiválasztott helyzet működő állapotának bemutatása phone- és map-widgetekkel. | `scenario`, locale, phone labels és scenario adatok. | Nincs lokális interakciós output. | Nincs saját CTA; globális Continue. | Continue → `collapse`; Back → `choose`. | Framework-compatible |
| 3 | `collapse` | `CollapseScreen` | A kommunikáció/szolgáltatás fokozatos romlásának animált bemutatása. | `scenario`, locale, phone state strings. | Belső `phase` 0–3; `onDone(true)` csak az utolsó phase után. | `Replay` gomb az animáció végén. | Continue csak `collapseDone=true` után engedélyezett; Continue → `human`; Back → `works`. | Requires adaptation |
| 4 | `human` | `HumanScreen` | A kapcsolatvesztés emberi/gyakorlati következményeinek bemutatása. | `scenario`, locale, phone/map/notification content. | Nincs lokális state output. | Nincs saját CTA; globális Continue. | Continue → `another`; Back → `collapse`. | Framework-compatible |
| 5 | `another` | `AnotherWayScreen` | A két oldal közti alternatív kapcsolat/út vizuális bemutatása. | Aktív locale. | Nincs lokális state output. | Nincs saját CTA; globális Continue. | Continue → `restored`; Back → `human`. | Framework-compatible |
| 6 | `restored` | `RestoredScreen` | Helyreállt/local kapcsolat, üzenet, map és megoldási elemek bemutatása. | `scenario`, locale, phone state és restored content. | Nincs lokális state output. | Nincs saját CTA; globális Continue. | Continue → `reflection`; Back → `another`. | Framework-compatible |
| 7 | `reflection` | `ReflectionScreen` | Két egymás után megjelenő reflektív állítás. | Aktív locale. | Nincs lokális state output. | Nincs saját CTA; globális Continue. | Continue → `final`; Back → `restored`. | Framework-compatible |
| 8 | `final` | `FinalScreen` | A történet fő kérdésének és promptjának megjelenítése. | Aktív locale. | Nincs lokális state output. | Nincs saját CTA; globális Continue. | Continue → `compare`; Back → `reflection`. | Framework-compatible |
| 9 | `compare` | `CompareScreen` | Hagyományos/offline phone-állapot és a fenntartott eszköz/kapcsolat vizuális összevetése. | Aktív locale, compare dictionary és device image. | Nincs lokális state output. | Nincs saját CTA; globális Continue. | Continue → `solutions`; Back → `final`. | Requires adaptation |
| 10 | `solutions` | `SolutionsScreen` | A végső capability-összegzés, learn-more rész és lezáró műveletek. | `scenario`, locale, solutions dictionary, scenario content. | Restart → step 0; Share → native share vagy clipboard; `copied` 2,5 másodpercig true. | Learn-more külső link, Restart, Share. | Back → `compare`; Restart → `welcome`; nincs Continue. | Requires adaptation |

### Képernyő-szerepek

- `welcome`: entry/context.
- `choose`: reader choice / scenario selection.
- `works`, `collapse`, `human`, `another`, `restored`, `reflection`, `final`, `compare`: narrative locations.
- `solutions`: completion/end és product CTA-kat tartalmazó lezáró location.

## 2. Navigációs gráf

### Normál lineáris út

```text
welcome --Start--> choose
choose --select scenario--> works
works --Continue--> collapse
collapse --animation complete--> human
human --Continue--> another
another --Continue--> restored
restored --Continue--> reflection
reflection --Continue--> final
final --Continue--> compare
compare --Continue--> solutions
```

### Visszaút

Az `step - 1` általános handler miatt minden `step > 0` állapotban elérhető a Back:

```text
choose ← works ← collapse ← human ← another ← restored ← reflection ← final ← compare ← solutions
```

A Back nem módosítja explicit módon a `scenario` értékét. A `collapse` állapotába visszatérve a lokális `CollapseScreen` komponens újra mountolódhat, ezért a phase viselkedését külön kell baseline-ként ellenőrizni.

### Speciális útvonalak

- `choose` scenario-választása újraállítja a `collapseDone` értékét `false`-ra.
- `collapse` esetén a Continue disabled, amíg az animáció utolsó phase-e be nem fejeződik.
- `collapse` Replay visszaállítja a phase-t `-1`-re és újraindítja a futást.
- `solutions` Restart visszaállítja a `collapseDone` értéket és a `welcome` lépésre ugrik.
- Nincs deep link, URL-alapú location-azonosító vagy branching story graph a jelenlegi `StoryApp`-ban.
- A `choose` kiválasztás 5 scenario közül választ, de nem branchingel a későbbi screen-sorrendben; minden scenario ugyanazon a 8–10. lépésen halad végig.

**Besorolás:** a lineáris step navigation és Back/Continue alapvetően framework-compatible. A `collapse`-hoz kötött globális blokk és a scenario-state implicit React stateként kezelése adaptationt igényel. Általános engine change jelen inventory alapján nem bizonyított.

## 3. Progress modell

### Implementált viselkedés

- A progress `step` egész szám a `Story` komponensben.
- Kezdőérték: `0`.
- Tartomány: `0`–`10`.
- A `CHAPTERS` értéke `STEPS.length - 1`, azaz `10`.
- `step > 0` esetén a header progressbarként jelenik meg.
- `aria-valuemin=1`, `aria-valuemax=10`, `aria-valuenow=step`.
- 10 vizuális sáv jelenik meg; az `i < step` sávok aktívak.
- A `step` váltásakor a window scroll top-ra áll.
- A progress nincs localStorage-ban, URL-ben, cookie-ban vagy szerveroldali persistence-ben mentve.
- A story bezárása vagy frissítése után nincs dokumentált resume.
- A `scenario` külön state, de nem része per-location progress modellnek.
- A `collapseDone` ideiglenes UI-gate, nem tartós milestone.

### Framework-besorolás

| Elem | Besorolás | Megjegyzés |
|---|---|---|
| Current step kijelzése | Framework-compatible | Engine progress coordinator számára közvetlenül érthető. |
| Lineáris chapter count | Framework-compatible | Explicit, stabil story location-sorrendként kezelhető. |
| Collapse completion gate | Requires adaptation | Tartalmi/transition rule-ként kellene deklarálni, nem rejtett UI state-ként. |
| Session persistence | Requires adaptation | A jelenlegi alkalmazásban nincs implementálva. |
| Resume | Requires engine change vagy capability-bővítés | Csak akkor engine change, ha az általános session/persistence contract hiányosnak bizonyul. |
| Completion state | Requires adaptation | A `solutions` végállapot implicit; explicit completion kell. |

## 4. CTA-inventory

| Hely | CTA / action | Implementált outcome | Destination | Besorolás |
|---|---|---|---|---|
| `welcome` | Start | `goTo(1)` | `choose` | Framework-compatible |
| `choose` | Scenario card | `setScenario(id)`, `setCollapseDone(false)`, `goTo(2)` | `works` | Requires adaptation |
| Globális footer | Back | `goTo(step - 1)` | Előző step | Framework-compatible |
| Globális footer | Continue | `goTo(step + 1)` | Következő step | Framework-compatible |
| `collapse` | Replay | phase reset és új run | Ugyanaz a screen | Requires adaptation |
| `solutions` | Learn more external link | Külső navigáció | `https://anvurm.com/user?ref=KNOCHL` | Requires adaptation |
| `solutions` | Restart | `collapseDone=false`, `goTo(0)` | `welcome` | Framework-compatible |
| `solutions` | Share | Web Share API vagy clipboard fallback | Aktuális origin + pathname | Requires adaptation |

### CTA-részletek

- A Back és Continue jelenleg engine-szintű navigációs kontrollok, nem content CTA-k.
- A `choose` kártyák reader choice-ként viselkednek, de a jelenlegi implementációban a scenario ID közvetlenül React state-be kerül.
- A `Replay` screen-specifikus action, amely a screen belső animációját indítja újra.
- A Learn-more link hard-coded külső destinationt tartalmaz.
- A Share a `navigator.share`-t használja, ha elérhető; ellenkező esetben `navigator.clipboard.writeText` fut.
- A Share adatobjektuma: `title=t.welcome.title`, `text=t.final.shareText`, `url=window.location.origin + window.location.pathname`.
- A share fallback a `t.ui.shared` visszajelzést mutatja, majd 2500 ms után visszaáll.

## 5. Locale-inventory

### Támogatott locale-ok

Az `lib/i18n/index.ts` alapján:

```text
en, hu
```

Dictionary-k: `lib/i18n/en.ts`, `lib/i18n/hu.ts`.

### Locale kiválasztása

- Kezdő állapot: `en`.
- A `LanguageProvider` mount után localStorage-ból olvas a `wtnd-locale` kulcsról.
- Érvényes mentett érték csak `en` vagy `hu`.
- Mentett érték hiányában a `navigator.languages`, majd `navigator.language` alapján történik a detektálás.
- A detektor csak a locale első részét nézi (`hu-HU` → `hu`).
- Ismeretlen nyelv esetén fallback: `en`.
- A locale váltása `document.documentElement.lang` értékét is frissíti.
- A manuális váltás localStorage-ba ment.

### Lokalizált tartalomterületek

Mindkét dictionary tartalmazza a framework szempontból releváns területeket:

- `meta`, `ui`;
- `welcome`, `choose`, `scenarios`;
- `phone`;
- `works`, `collapse`, `human`, `another`, `restored`, `reflection`, `final`, `compare`, `solutions`.

### Besorolás

| Elem | Besorolás | Megfigyelés |
|---|---|---|
| Két dictionary | Framework-compatible | Locale-változatok explicit módon léteznek. |
| Story és UI text külön dictionary-területei | Framework-compatible | Story localization és interface localization elkülöníthető. |
| localStorage locale persistence | Requires adaptation | Product/session policyként kell dokumentálni. |
| Locale váltás aktuális location megtartásával | Framework-compatible | A `step` nem resetelődik locale váltáskor. |
| Fordítási coverage és hosszú szövegek | Requires adaptation | A jelen inventory forráskódot lát; vizuális locale QA nincs része. |

## 6. Sharing behavior

A sharing kizárólag a `solutions` screen végén érhető el.

1. A Share gomb meghívja a `share` függvényt.
2. Összeáll a title, text és URL.
3. Ha a böngésző támogatja a `navigator.share` API-t, a natív share sheet indul.
4. Ha nem támogatja, a teljes szöveg és URL a clipboard-ba kerül.
5. Sikeres clipboard fallback után `copied=true`, a gomb `t.ui.shared` feliratot mutat.
6. 2500 ms után a visszajelzés visszaáll.
7. Elutasított natív share esetén a catch blokk elnyeli a hibát; külön hibaüzenet nincs.

### Sharing-besorolás

**Requires adaptation.** A capability framework-kompatibilis, de a jelenlegi behavior:

- nem tartalmaz explicit share policy-t;
- nem deklarál privacy-szabályt;
- csak a jelenlegi pathname-t osztja meg, location-azonosítót nem;
- nem különíti el az ANVURM product boundary-t a megosztási adaptertől;
- a natív share elutasítását nem jelzi a felhasználónak.

Ez a jelenlegi alkalmazás tényeinek leírása, nem módosítási javaslat.

## 7. Theme-inventory

### Közös vizuális rendszer

A képernyők közös komponenseket és Tailwind utility classokat használnak. A fő vizuális elemek:

- `StoryStage`, `Reveal`, `Eyebrow`;
- `Phone`, `StatusBar`, `Bubble`, `MapCard`, `Notification`, `Tile`;
- `bg-background`, `bg-card`, `text-foreground`, `text-muted-foreground`, `text-primary` és kapcsolódó semantic classok;
- lekerekített kártyák és gombok;
- cyan/primary kiemelés és glow;
- `fade-in`, `zoom-in`, `slide-in-from-bottom`, `animate-dash`, `animate-pulse-ring`;
- `motion-reduce` fallbackek több animációnál;
- responsive breakpointok: alap mobile, `sm`, `lg`.

### Screen-specifikus vizuális patterns

| Pattern | Használat | Besorolás |
|---|---|---|
| Hero image + gradient overlay | `welcome` | Requires adaptation |
| Scenario image cards | `choose` | Requires adaptation |
| Phone signal states | `works`, `collapse`, `human`, `restored`, `compare`, `solutions` | Requires adaptation |
| Map / message / notification widgets | story middle screens | Requires adaptation |
| Step reveal animation | több screen | Framework-compatible |
| Progress segments | globális header | Framework-compatible |
| Bottom sticky navigation | minden nem-welcome screen | Requires adaptation |
| Device comparison visual | `compare` | Requires adaptation |
| Capability radial visual | `solutions` | Requires adaptation |
| Reduced-motion class behavior | animations | Framework-compatible |

A theme jelenlegi része részben semantic classokra épül, de a layout, animation és copy-screen kapcsolat több komponensben közvetlenül kódolt. Ezért a teljes theme layer-be emelés adaptationt igényelne.

## 8. Mobile-specific behavior

### Megfigyelt implementáció

- `min-h-dvh` használata a viewport magasságához.
- `env(safe-area-inset-top)` és `env(safe-area-inset-bottom)` a header/footer paddingben.
- Mobile-first alapméretek, majd `sm` és `lg` responsive módosítások.
- Phone mockupok `vw`, `dvh` és max-width alapú méretezése.
- A footer `sticky bottom-0`, gradient háttérrel, hogy a navigáció mobilon elérhető maradjon.
- Touch feedback: `active:scale-[0.98]` és scenario card scale.
- Nagyméretű, kör alakú Back/Continue gombok.
- A compare screen mobile-on sorrendezett, nagyobb viewporton többoszlopos.
- A solutions action gombok mobile-on egymás alatt, nagyobb viewporton sorban jelennek meg.
- A header nyelvváltót és progress bart tartalmaz.
- `motion-reduce:animate-none` és `motion-reduce:transition-none` több helyen.
- `aria-live`, `aria-label`, `role=progressbar`, `role=img` és `document.documentElement.lang` accessibility támogatást adnak.

### Besorolás

**Requires adaptation.** A mobile-first behavior jól azonosítható framework capabilityként, de a jelenlegi screen layoutok és phone mockupok ANVURM-specifikus presentation patternként vannak implementálva. A viewport-, safe-area-, touch- és reduced-motion viselkedés framework-kompatibilis alap.

## 9. Összesített framework-besorolás

| Terület | Összesített besorolás | Fő megfigyelés |
|---|---|---|
| Screen sequence | Framework-compatible | Explicit, 11 elemű lineáris step-lista. |
| Navigation | Framework-compatible | Back/Continue és egy collapse gate. |
| Story content | Requires adaptation | Dictionary és screen komponens között szétosztva; explicit content model nincs. |
| Progress | Requires adaptation | In-memory step progress; nincs persistence/resume. |
| CTA | Requires adaptation | Navigációs és product actionök keverednek. |
| Localization | Framework-compatible | `en`/`hu`, fallback és localStorage váltás létezik. |
| Sharing | Requires adaptation | Native share/clipboard működik, de privacy- és destination-contract implicit. |
| Theme | Requires adaptation | Közös semantic utility-k és komponensek vannak, de screen layoutok kódoltak. |
| Mobile behavior | Framework-compatible alapokkal, adaptation szükséges | Mobile-first, safe-area, touch és reduced-motion jelen van. |
| Engine change | Nem bizonyított | A jelenlegi inventory alapján előbb content/theme/CTA/adapter adaptation szükséges. |

## 10. Tényalapú következtetés

A jelenlegi alkalmazás egy működő, 11 lépéses, bilingual, mobile-first, animált storytelling flow. A közös engine-szerű viselkedés legerősebb elemei a lineáris navigation, a progress indicator, a locale provider, a presentation pattern-ek, a CTA-k és a végső sharing.

A framework-kompatibilitás fő akadálya nem egy bizonyított hiányzó engine capability, hanem az, hogy a story content, a visual presentation, a scenario state és a CTA behavior jelenleg React komponensekben és dictionary-kben keveredik. A tényleges ANVURM discovery inventory elkészítéséhez a konkrét képernyők, tartalmak, átmenetek és action outcome-ok baseline-felvétele szükséges; ez a dokumentum az implementációban megfigyelhető szerkezetet és behavior-t rögzíti.
