# Brukerveiledning for Ting

Ting holder orden på det du eier, og hvor du har det. Alt ligger kryptert på
enheten din. Veiledningen følger en typisk flyt: Legge til, endre,
slette, finne og hente ut. Nederst står annet å finne ved behov.

**Appen:** https://elzacka.github.io/ting/

## Innhold

- [[#Kom i gang|Kom i gang]]
	- [[#Kom i gang#1. Installer appen|1. Installer appen]]
	- [[#Kom i gang#2. Velg et passord|2. Velg et passord]]
	- [[#Kom i gang#3. Lag kategoriene og egenskapene du trenger|3. Lag kategoriene og egenskapene du trenger]]
	- [[#Kom i gang#4. Legg til de første tingene|4. Legg til de første tingene]]
	- [[#Kom i gang#5. Ta vare på dataene|5. Ta vare på dataene]]
- [[#Slik er appen bygd opp|Slik er appen bygd opp]]
- [[#Legge til|Legge til]]
	- [[#Legge til#En ting|En ting]]
	- [[#Legge til#Mange ting|Mange ting]]
	- [[#Legge til#En egenskap|En egenskap]]
	- [[#Legge til#En kategori|En kategori]]
- [[#Endre|Endre]]
	- [[#Endre#En ting|En ting]]
	- [[#Endre#Mange ting|Mange ting]]
	- [[#Endre#Egenskaper|Egenskaper]]
	- [[#Endre#Kategorier|Kategorier]]
- [[#Slette|Slette]]
- [[#Finne igjen|Finne igjen]]
	- [[#Finne igjen#Velge kategorier|Velge kategorier]]
	- [[#Finne igjen#Søke|Søke]]
	- [[#Finne igjen#Filtrere|Filtrere]]
	- [[#Finne igjen#Sortere og tilpasse tabellen|Sortere og tilpasse tabellen]]
- [[#Skrive ut og hente ut|Skrive ut og hente ut]]
- [[#Ta vare på dataene|Ta vare på dataene]]
- [[#Bruke flere enheter|Bruke flere enheter]]
- [[#Oppslag|Oppslag]]
	- [[#Oppslag#Søk|Søk]]
	- [[#Oppslag#Felttyper|Felttyper]]
	- [[#Oppslag#Egenskaper for det Ting ikke har egne funksjoner for|Egenskaper for det Ting ikke har egne funksjoner for]]
	- [[#Oppslag#Innstillinger|Innstillinger]]
	- [[#Oppslag#Hurtigtaster|Hurtigtaster]]
- [[#Hvis noe går galt|Hvis noe går galt]]
- [[#Personvern|Personvern]]

## Kom i gang

### 1. Installer appen

Adressen åpner en demo med eksempler. Der kan du se, søke, filtrere og åpne
Innstillinger, men ikke legge til eller endre noe. Installer appen for å
registrere tingene dine. Trykk på «Installer» øverst til høyre. Knappen
starter installeringen, eller viser hvor menyvalget er.

| Enhet | Slik |
|---|---|
| Mac eller PC med Chrome eller Edge | «Installer», eller installeringsikonet til høyre i adressefeltet |
| Mac med Safari | Del-ikonet i verktøylinjen › «Legg til i Dock» |
| iPhone | Åpne adressen i Safari › ••• ved adressefeltet › «Del» › «Legg til på Hjem-skjerm» |
| iPad | Åpne adressen i Safari › Del-ikonet › «Legg til på Hjem-skjerm» |
| Android | «Installer» i varselet, eller «Installer app» i menyen |

### 2. Velg et passord

Du trenger ikke velge et nytt passord hvis du har et register fra før. Se [Hente
registeret tilbake](#hente-registeret-tilbake).

Appen åpner uten spørsmål, også første gang. Velg et passord før du tar
sikkerhetskopi eller kobler til en tom mappe:

1. Åpne Innstillinger.
2. Trykk på «Velg passord». Knappen er rød til du har valgt et.
3. Skriv et passord på minst 12 tegn i begge feltene, og lagre det i
   passordbehandleren.

> [!WARNING]
> Uten passordet kan du ikke åpne en sikkerhetskopi eller fil på en ny enhet.
> Ingen kan hente det frem igjen.

På en ny enhet skriver du passordet én gang: Første gang du henter inn en fil
eller en mappe fra registeret ditt.

«Husk passord» står på som standard, og da åpner appen uten å spørre. Slå det av
for å låse appen på enheten du bruker:

- Appen spør om Face ID eller Touch ID der enheten kan det, og ellers om
  passordet. Passordbehandleren fyller det inn etter sin egen Face ID eller
  Touch ID.
- «Husk passord» står fortsatt på hvis du lukker vinduet for Face ID eller
  Touch ID.
- På en enhet uten Face ID eller Touch ID skriver du passordet én gang til før
  «Husk passord» slås av. Da kan du ikke låse deg ute med et passord du har
  glemt.
- Hengelåsen i topplinja og valget «Lås appen etter 10 minutter uten bruk»
  kommer frem.
- Appen ber deg velge passord først hvis du ikke har et når du slår av «Husk
  passord», eksporterer eller kobler til en tom mappe.
- Appen ber Passord-appen fjerne passnøkkelen «Ting» når du slår «Husk
  passord» på igjen. Slett den selv hvis den blir liggende.
- Appen i en nettleserfane er en demo uten ditt register. Den har ikke noe
  passord.

### 3. Lag kategoriene og egenskapene du trenger

En **egenskap** er en kolonne i tabellen. Bare «Navn» finnes fra start. En
**kategori** er en verdi i egenskapen Kategori, og bestemmer hvilke ting og
hvilke kolonner du ser. Et godt utgangspunkt:

| Egenskap | Felttype | Alternativer eller enhet |
|---|---|---|
| Kategori | Valgliste | Turutstyr, Kjøkken, Klær og sko, Data og kontor |
| Plassering | Plassering | Loftsbod/Hylle 2/Boks 4 |
| Kjøpesum | Tall | kr |
| Kjøpsdato | Dato | |
| Kommentar | Tekst | |

Se [Legge til en egenskap](#en-egenskap) og [Legge til en
kategori](#en-kategori). Ting har ingen faste felt for lån, tilstand eller
antall: Det er egenskaper du lager selv, se [Egenskaper for det Ting ikke har
egne funksjoner for](#egenskaper-for-det-ting-ikke-har-egne-funksjoner-for).

### 4. Legg til de første tingene

Se [Legge til en ting](#en-ting). Det du ikke vet ennå, lar du stå tomt:
`-har:kjøpesum` i søket finner tingene som mangler den senere.

### 5. Ta vare på dataene

Velg en lagringsmappe eller ta en sikkerhetskopi, se [Ta vare på
dataene](#ta-vare-på-dataene).

---

## Slik er appen bygd opp

| Del | Hvor | Gjør |
|---|---|---|
| Kategorifeltet | Øverst til venstre i registeret | Velger hvilke kategorier du ser. Uten valgt kategori vises ingen tabell |
| Pluss | Øverst til høyre | «Legg til ting» eller «Legg til egenskap» |
| Nedlasting og utskrift | Ved siden av pluss | Henter ut det du ser, se [Skrive ut og hente ut](#skrive-ut-og-hente-ut) |
| Den grå linja | Under knappene | Hvor mange ting du ser, summer i kr, og «Vis n kolonner til» |
| Tabellen | Under | Én rad per ting. Navnet åpner tingens side; en annen celle endrer raden |
| Forstørrelsesglasset | Topplinja | Søk og filtre |
| Tannhjulet | Topplinja | Innstillinger |

Under 600 px bred, altså på mobilen, er appen laget for tre ting: Legge til én
ting, finne en ting og se på en ting. Det gjelder også når du snur mobilen på
siden. Kolonner, summer, utskrift og regneark hører til skrivebordet og vises
ikke der. Søkefeltet ligger øverst. Nederst, der tommelen er, ligger pluss for
ny ting i midten, tannhjulet for Innstillinger til høyre og kvitteringssymbolet
til venstre.

---

## Legge til

En ny ting begynner med «I bruk» i Status og «Leilighet» i Plassering, ved
skrivebordet, på mobilen og fra en kvittering. Appen velger stedet der du har
flest ting hvis registeret ikke har Leilighet. Velg noe annet hvis det ikke
stemmer. Den neste tingen du legger til, får det samme som den forrige.

### En ting

**Ved skrivebordet:** Klikk i «Legg til ting» nederst i tabellen, eller pluss ›
«Legg til ting». En ny rad åpner seg. Skriv navnet og det du vet. Trykk
<kbd>Enter</kbd> eller klikk i «Legg til ting» igjen for neste rad. «Lagre»
nederst lagrer alle radene på én gang.
En rad du ikke skriver noe i, forsvinner når du klikker et annet sted.

Valglister, datoer og plasseringer arver verdien fra raden over. Står du i én
kategori, får nye rader den kategorien.

**Med kvitteringen foran deg, ved skrivebordet:** Skriv navn, pris, butikk og
dato på første rad og trykk <kbd>Enter</kbd>. På neste rad står butikk og dato
allerede der; skriv navn og pris. Gjenta for hver linje på kvitteringen, og
trykk «Lagre». Pris og tekst arves ikke.

**Med tingen i hånden, på mobilen:**

1. Pluss nederst i midten åpner «Ny ting».
2. Velg kategori øverst. Den står igjen fra forrige ting. Skjemaet viser bare
   feltene kategorien har, de samme som på siden til en ting. Legger du til en
   egenskap i kategorien, kommer feltet med en gang. Trykk på feltet for å
   velge noe annet i listen, eller skriv en ny verdi i feltet øverst. Den nye
   verdien er valgt med en gang. Trykk på valget igjen hvis du vil fjerne det.
3. Skann eller skriv koden i «Strekkode», rett under kategorien. Har
   registeret en ting med samme kode fra før, fyller appen inn navnet og
   feltene fra den nyeste av dem, uten nett, og viser hvor mange registeret
   har. Datoer fyller appen ikke inn.
4. Trykk på bildefeltet ved siden av navnet. «Ta bilde» åpner kameraet, og
   «Legg til bilde» åpner bildene dine. Gjenta for flere bilder, for eksempel
   av etiketten. Tallet på bildefeltet viser hvor mange bilder tingen har.
   Appen leser strekkoden på bildene og fyller inn «Strekkode» hvis feltet er
   tomt.
5. Skriv navnet. «Neste» på tastaturet går til neste felt.
6. Fyll ut de andre feltene. Plassering kommer først. Valglister velges på
   samme måte som kategorien. En ny plassering skriver du med skråstrek mellom
   nivåene: «Bod / Hylle 2 / Blå kasse».
7. «Lagre» nederst. Skjermen går til toppen, klar for neste ting. Valglister,
   plassering og datoer står igjen, tekst og tall begynner tomme.

Felt du lar stå tomme, kan du fylle inn ved skrivebordet senere. `-har:pris` i
søket henter frem de som mangler pris.

**Fra kvittering, på mobilen:** Første gang ber appen deg slå på «Les tekst på
kvitteringer». Den laster da ned KI-modeller og verktøy for tekstgjenkjenning,
omtrent 45 MB, og leser kvitteringer også uten nett. Bryteren står også i
Innstillinger.

1. Trykk på kvitteringssymbolet nederst til venstre. Kameraet åpner seg.
2. Ta bilde av kvitteringen. Legg den flatt, og ta bildet rett ovenfra med
   godt lys.
3. Appen retter opp bildet og fyller ut butikken, datoen (for eksempel
   03.10.2026) og én rad per ting med navn og pris.
4. Rett det som er feil, og fjern haken på det du ikke vil ha med.
5. Trykk på bildefeltet foran en ting for å ta bilde av den eller legge til
   bilder du har.
6. Sjekk kategorien, plasseringen og de andre feltene kategorien har. Appen
   foreslår dem, og de gjelder alle tingene på kvitteringen.
7. Trykk på «Lagre». Du kommer tilbake til listen.

- Prisen er det du betalte for hver ting, med mva og etter rabatt. To like ting
  blir to rader, med hver sin del av prisen.
- Hver ting får bildet av kvitteringen som kjøpsbevis, etter sine egne bilder.
  Bildet av tingen blir hovedbildet.
- Appen husker navnet du ga butikken, og bruker det på neste kvittering derfra.
- Appen foreslår kategori, merke, type og andre valglister ut fra navnet på
  tingen, butikken og tingene du har fra før. Et felt står tomt hvis appen
  finner ulike verdier for tingene på kvitteringen.
- Appen bruker egenskapene du har for butikk, kjøpsdato og pris i kr, også
  «Kjøpt» når den er tekst eller en valgliste. Appen lager Kjøpt hvor,
  Kjøpsdato og Pris hvis registeret mangler dem.
- Trykk på det lille bildet av kvitteringen hvis bildet er skjevt eller
  kuttet. Velg «Juster hjørnene», og dra hjørnene ut til kantene av
  kvitteringen. «Ta nytt bilde» åpner kameraet igjen.
- Appen sier fra når summen av alle linjene ikke stemmer med totalen på
  kvitteringen. Linjer uten hake teller med.

**Mange kvitteringer samtidig:** Slå på «Les tekst på kvitteringer» i
Innstillinger. Under bryteren velger du «Legg til bilder» (flere bilder, også på
mobilen) eller «Legg til fra mappe» (bare ved skrivebordet). Appen leser en
kvittering om gangen og lagrer tingene med en gang, uten at du ser over først.

- Hver ting får feltet «Gjennomgang» med verdien «Ikke gjennomgått», og
  bildet av kvitteringen som kjøpsbevis. Appen lager feltet første gang.
- Søk etter `Ikke gjennomgått` for å finne dem, også etter at du har lukket
  appen. Rett navn, pris og andre felt, og sett «Gjennomgang» til
  «Gjennomgått» når du er ferdig.
- Et bilde appen ikke finner noen ting på, lagrer ingenting. Appen lister
  navnene på bildene den ikke kunne lese, så du kan ta nye bilder.
- Appen velger kategori, plassering og andre lister på samme måte som for én
  kvittering.

**En bok, på mobilen:** Velg kategorien «Bøker» på «Ny ting». Feltet «ISBN»
kommer rett under kategorien. Trykk på strekkodesymbolet og ta bilde av
strekkoden bak på boka, eller skriv ISBN. Appen henter opplysningene om boka på
nett med en gang og fyller inn:

| Felt | Får |
|---|---|
| Navn | Tittelen på utgaven |
| Forfatter | Etternavn, fornavn. Flere forfattere skilles med semikolon |
| Utgitt | Året utgaven kom ut |
| Språk | Språket boka er skrevet på, eller oversatt til |

Forfatter, Utgitt og Språk fyller appen bare inn hvis kategorien har en
egenskap med det navnet. Er Språk en valgliste, bruker appen alternativet du
har, for eksempel «Norsk» for norsk bokmål. Et felt du har skrevet i selv, blir
stående. En bok du har registrert fra før, fyller appen inn fra registeret,
uten nett. Appen lagrer ISBN med 13 sifre, også når du skriver de 10 sifrene
fra en eldre bok, så et søk på ISBN finner alle eksemplarene.

**Med strekkoden:**

| Vil du                            | Slik                                                                                                                                                                                                                                                                                                                                                                         |
| --------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Lese koden fra etiketten          | Strekkodesymbolet ved feltet åpner kameraet. Ta et bilde av koden, så fyller appen inn feltet. Bildet blir ikke lagret på tingen. Appen leser også strekkoden på bildene av tingen og fyller inn feltet hvis det er tomt. Leseren kjenner EAN, UPC, ISBN, ITF, Code 128, GS1 DataBar, QR, Data Matrix, PDF417 og flere, og virker uten nett, også på iPhone. Ta et nytt bilde nærmere, rett forfra og uten refleks, hvis leseren ikke finner koden. Eller skriv tallene under streken |
| Slå opp en bok                    | Appen slår opp når kategorien har symbolet «Bok» og feltet har en hel ISBN, med 13 eller 10 sifre. En kategori med «bok» eller «bøker» i navnet får symbolet av seg selv. Appen spør Nasjonalbiblioteket først for norske bøker og Open Library først for andre. Knappen «Slå opp på nett» vises hvis oppslaget ikke kom gjennom, så du kan prøve igjen |
| Ta vare på et serienummer eller en QR-kode | Skann eller skriv inn koden. Appen lagrer den som tekst og slår den ikke opp |

### Mange ting

Kopier radene i Excel, Numbers eller Google Sheets. Klikk i en celle i tabellen
og lim inn. Blokken fyller mot høyre og nedover og lager nye rader. Lag
kolonnene i samme rekkefølge som regnearket først, så treffer alt. «Lagre».

### En egenskap

Pluss › «Legg til egenskap». Skriv navnet og velg felttype, se
[Felttyper](#felttyper). En valgliste kan få alternativer, et tall en enhet.

Står du i én eller flere kategorier, kan egenskapen høre til bare dem: «Bruk
bare i …» er huket av fra start. Under skjemaet står en hjelpetekst for feltet
du er i. Mens du skriver navnet, viser den egenskapene som begynner med det du
har skrevet, og hvor de finnes. Skriver du navnet på en egenskap en annen
kategori har, tar appen den i bruk her også i stedet for å lage en til.

### En kategori

Skriv en ny verdi i Kategori-kolonnen når du legger til en ting, så finnes
kategorien. Vil du lage den før du har ting til den: Kategorifeltet › «Endre
kategorier» › «Ny kategori». Gi den navn og symbol, og trykk «Lagre». Den står i
lista med 0 ting til du legger noe i den.

**Eksempel: En kategori med typer.** Ting har ingen underkategorier. Vil du dele
Underholdning i film, musikk og spill, gir du kategorien en valgliste med
typene. Bøker og Leker blir egne kategorier. Bare en kategori med symbolet «Bok»
kan slå opp bøker på nett.

1. Kategorifeltet › «Endre kategorier». Trykk på «Ny kategori» og skriv
   `Underholdning`. Gjør det samme for `Bøker` og `Leker`. Trykk «Lagre». Hver
   av dem får symbolet sitt av seg selv, og Bøker får «Bok».
2. Velg Underholdning i kategorifeltet. Pluss › «Legg til egenskap».
3. Fyll ut skjemaet og trykk «Lagre»:
   - Navn på egenskap: `Type`
   - Felttype: Valgliste
   - Alternativer: `Film, Musikk, CD, Brettspill, Dataspill`

«Bruk bare i Underholdning» er huket av, så Type hører bare til Underholdning.
Står du i Underholdning, får du en kolonne og et filter for Type. På «Ny ting»
på mobilen står typene som valg under Type når kategorien er Underholdning. I
utskriften kan du gruppere etter Type.

**Har du allerede kategorier som Film og Musikk,** gir du tingene en type før du
slår kategoriene sammen:

1. Velg Film og legg til Type som over.
2. Huk av alle tingene › «Endre verdi» › Type: `Film` › «Lagre».
3. Gjør det samme for Musikk og de andre. Appen lager ikke en ny Type, men bruker
   den du har.
4. «Endre kategorier»: Gi hver av dem navnet `Underholdning`. De blir én
   kategori, og Type følger med.

---

## Endre

### En ting

| Hvor | Slik |
|---|---|
| I tabellen | Klikk i cellen og skriv. Raden får en grønn strek til venstre. «Lagre» nederst lagrer, <kbd>Esc</kbd> spør om du vil forkaste |
| På tingens side | Trykk på navnet i tabellen, så på raden du vil endre. Under en valgliste eller en plassering står verdiene du alt bruker. Trykker du på én, lagrer appen den. <kbd>Enter</kbd> eller et trykk utenfor lagrer, <kbd>Esc</kbd> angrer. Siden viser plasseringen først, så egenskapene tingens kategori har |
| Bilder | På tingens side: Bildefeltet ved siden av navnet, eller «Legg til bilde» når tingen har bilder. Du kan velge flere. Trykk på et lite bilde for å gjøre det til hovedbilde; krysset fjerner det |

### Mange ting

Huk av tingene i tabellen. Avkrysningsboksen i overskriften huker av alle du
ser. Linja øverst viser da **«n valgt · Endre verdi · Skriv ut · Last ned ·
Slett · ×»**.

«Endre verdi»: Velg egenskap, skriv verdien og trykk «Fyll inn». Den kommer på
alle tingene du har huket av. Radene viser hva som endres, og ingenting lagres før du trykker
«Lagre». Et tomt felt fjerner verdien. Slik flytter du for eksempel ti ting til
en ny plassering, eller til en annen kategori.

Du kan også kopiere én celle og lime den inn nedover.

### Egenskaper

Pilen ved kolonnenavnet åpner «Endre egenskaper». Alle egenskapene står der,
én på hver linje: Navn, felttype, enhet eller alternativer, kategoriene den
hører til, og antall ting med verdi. Endre det du vil, og trykk «Lagre».

| Vil du | Slik |
|---|---|
| Endre navn, felttype eller enhet | Skriv eller velg på linja. Navn kan bare få nytt navn |
| Se, endre og legge til alternativene i en valgliste | «n alternativer» på linja, se [Alternativer](#alternativer) |
| Velge kategoriene som bruker egenskapen | Knappen med kategoriene |
| Slette egenskapen | Det røde krysset på linja, se [Slette](#slette) |

Verdiene blir stående som de er når du endrer felttypen. Slik gjør du for
eksempel en valgliste med plasseringer om til felttypen Plassering.

Knappen med kategoriene åpner en liste der du huker av kategoriene som bruker
egenskapen. «Alle kategorier» tar også med kategorier du lager senere. Uten
hake bruker ingen kategori egenskapen: Verdiene blir stående, men tabellen viser
den ikke i noen kategori.

Kategori står ikke i lista. Pilen ved Kategori åpner «Endre kategorier», se
[Kategorier](#kategorier).

### Alternativer

Knappen «n alternativer» på linja til en valgliste i «Endre egenskaper». Lista
viser alle alternativene og hvor mange ting som har hvert av dem, også dem med
0 ting. «Egenskaper» øverst fører tilbake til alle egenskapene.

| Vil du | Slik |
|---|---|
| Endre et alternativ | Skriv det nye navnet. Alle tingene som har det, følger med |
| Slå sammen to | Gi det ene samme navn som det andre |
| Legge til et alternativ | «Nytt alternativ» |
| Fjerne et alternativ | Det røde krysset. Har ting det, sier appen hvor mange og spør først |

Ingenting lagres før du trykker «Lagre». Har du skrevet et alternativ på flere
måter, for eksempel «Bøker» og «bøker», står det én gang i lista. Når du
lagrer, får alle tingene skrivemåten som står der. Kategori har egne
alternativer under «Endre kategorier».

### Kategorier

Kategorifeltet › «Endre kategorier» nederst i lista, eller pilen ved Kategori.

| Vil du | Slik |
|---|---|
| Velge symbol | Trykk på symbolet. Velg i rutenettet; navnet på symbolet står nederst. «Velg ut fra navnet» går tilbake til forslaget |
| Velge egenskapene til en kategori | Trykk på «n egenskaper» på linja til kategorien. Huk av dem kategorien skal ha, fjern haken på dem den ikke skal ha, og trykk «Lagre». Står du i kategorien, viser tabellen bare egenskapene med hake |
| Endre navn | Skriv det nye navnet. Alle tingene i kategorien og egenskapene som hører til den, følger med |
| Slå sammen to | Gi den ene samme navn som den andre |
| Slette en kategori | Det røde krysset. Det står bare ved kategorier som ingen ting har |

Ingenting lagres før du trykker «Lagre». Til du velger et symbol selv, foreslår
appen et ut fra ordene i navnet.

---

## Slette

| Vil du slette | Slik |
|---|---|
| Én ting | På tingens side: «Slett» nederst |
| Flere ting | Huk av tingene › «Slett» i linja øverst |
| En egenskap | Pilen ved kolonnenavnet › det røde krysset på linja til egenskapen › «Lagre» |
| Et alternativ i en valgliste | Pilen ved kolonnenavnet › «n alternativer» › det røde krysset › «Lagre» |
| En kategori | Flytt tingene først til en annen kategori med «Endre verdi». Deretter «Endre kategorier» › det røde krysset › «Lagre» |

Sletter du en egenskap, forsvinner verdien fra alle ting. Har den verdier, sier
appen hvor mange ting det gjelder, og spør først. Det du sletter, kan du ikke
få tilbake, utenom fra en sikkerhetskopi.

---

## Finne igjen

### Velge kategorier

Registeret åpner med «Velg kategori» og uten tabell. Trykk på feltet og velg én
eller flere kategorier. Lista blir stående åpen, så du kan velge flere; de du
har valgt, får en hake foran navnet. Trykk på en valgt kategori igjen for å ta
den bort.

| Valg | Gjør |
|---|---|
| En kategori | Tingene i den, og kolonnene som hører til den |
| Flere kategorier | Tingene i alle, og kolonnene som hører til minst én av dem |
| «Alle» | Alt, og lukker lista |
| «Velg ingen» | Skjuler tabellen igjen |

<kbd>Esc</kbd> eller et klikk utenfor lukker lista, og piltastene flytter i
den. Kategori-kolonnen er borte så lenge du står i én kategori: Der sier den det
samme på hver rad.

### Søke

Trykk på forstørrelsesglasset, <kbd>⌘</kbd>+<kbd>K</kbd> på Mac eller
<kbd>Ctrl</kbd>+<kbd>K</kbd> på PC, eller bare begynn å skrive. Søket tåler
skrivefeil og forstår spørsmål som `pris>1000` og `plassering:loftsbod`. Tall
og koder må stemme nøyaktig.
«Søketips» under feltet viser alle, med eksempler fra dine egne kolonner. Se
[Søk](#søk).

Trykk på forstørrelsesglasset igjen for å gjemme feltet og filtrene. Søket
gjelder fortsatt: Ikonet lyser grønt, og linja øverst sier for eksempel «12 av
304 ting». Tøm feltet med krysset, filtrene med «Fjern alle filtre», eller alt
med «Vis alle ting».

### Filtrere

Filtrene ved siden av søkefeltet viser hver verdi med antall, for det du ser.

- Datoer filtreres per år.
- En plassering får ett filter per nivå: «Plassering» er rommet, «Plassering 2» hylla,
  «Plassering 3» boksen.
- Egenskaper der nesten hver ting har sin egen verdi, som pris og ordrenummer,
  får ikke filter. Bruk søket, for eksempel `pris>1000`.

### Sortere og tilpasse tabellen

| Vil du | Slik |
|---|---|
| Sortere | Klikk på kolonnenavnet: Stigende, synkende, av |
| Flytte en kolonne | Dra kolonnenavnet dit du vil ha kolonnen. En strek viser hvor den havner. På en berøringsskjerm holder du fingeren på navnet til kolonnen løsner, og drar. Navn står alltid først |
| Endre bredde | Dra i kanten av kolonneoverskriften. Dobbeltklikk der for å tilpasse bredden til innholdet |
| Se kolonner som er skjult | «Vis n kolonner til» på den grå linja |
| Skjule en kolonne for godt | Innstillinger › «Egenskaper i tabellen». Der står egenskapene alle kategoriene har, i alfabetisk rekkefølge etter Navn. «Velg alle» og «Velg ingen» viser eller skjuler alle på én gang. Egenskapene til én kategori velger du under [Kategorier](#kategorier) |
| Se lange verdier i sin helhet | Innstillinger › «Bryt lang tekst i tabellen» |

Tabellen viser kolonnene kategorien din har, også de tomme: Det er dem du har
igjen å fylle ut. Kolonner for alle kategorier er skjult når de er tomme der du
står, eller har samme verdi på hver rad; de skiller ikke tingene fra hverandre.
«Vis n kolonner til» viser dem. Kolonner som kategorien ikke har, viser tabellen
aldri. Hvilke den har, velger du under [Kategorier](#kategorier). Går tabellen lenger enn kortet, blekner høyre kant: Rull sidelengs.

**På mobilen** viser lista bare det du søker etter, med plassering og kategori
rett under navnet. En ting uten bilde viser symbolet til kategorien sin. Trykk
på tingen for å se alt.

---

## Skrive ut og hente ut

Snevre inn med kategori, søk eller filtre til det som skal med, eller huk av
tingene.

| Vil du | Slik |
|---|---|
| Utskrift eller PDF | Skriverikonet øverst til høyre, eller «Skriv ut» når du har huket av ting: Da kommer bare de med |
| Regneark (CSV) | Nedlastingsikonet, eller «Last ned» for tingene du har huket av. Fila åpner rett i Excel og Numbers, med norske tall og datoer |

I utskriften er kolonnene du ser, valgt fra start. Fjern hakene for dem som ikke
skal med, og trykk «Skriv ut». Registeret under valgene viser utskriften slik
den blir. Rapporten får tittel, dato og sidetall. To valg bestemmer formen:

| Valg | Gjør |
|---|---|
| Grupper etter | En valgliste eller ett nivå i en plassering blant kolonnene du ser, for eksempel Kategori under «Alle» eller «Plassering 2» for hylla. Tingene kommer under hver sin overskrift, med sum per gruppe og en sluttsum |
| Ta med bilder | Hver ting får hovedbildet sitt. Ting uten bilde får en tom ramme, så du ser hvilke som mangler |

Uten noen av dem skrives tabellen ut som den står. Med ett av dem kommer tingene
under hverandre, én blokk per ting. Summene følger det som kommer med.

Utskrift og CSV er ukryptert og laget for å leses. De er ikke en sikkerhetskopi.

---

## Ta vare på dataene

Dataene ligger bare på enheten. De er borte derfra hvis du mister enheten, eller
hvis nettleseren sletter dataene til appen. Velg én av to måter under
Innstillinger:

| Måte | Passer når | Slik |
|---|---|---|
| Lagringsmappe | Du bruker Chrome eller Edge på Mac eller PC og vil ha en kopi som alltid er oppdatert | «Velg». Knappen er rød til du har valgt en mappe. Appen skriver `ting.json` og bildene dit hver gang du lagrer. Vises ikke på mobil og nettbrett, fordi mobil og nettbrett ikke kan nå en mappe |
| Sikkerhetskopi | Du bruker Safari eller iPhone, eller vil ha en fil å legge et trygt sted | På iPhone lagrer «Eksporter/del fil» fila i Filer eller sender den med AirDrop. På Mac og PC laster «Eksporter fil» den ned. «Velg fil» ved «Importer til registeret» henter den inn igjen. Appen spør om du vil slå sammen eller erstatte alt hvis registeret har ting fra før |

Begge tar med alle ting, egenskaper, kategorier, bilder og
kolonneinnstillinger, er kryptert med passordet ditt og åpnes på enhver enhet
der du skriver det inn.

«Erstatt alt» gjelder bare enheten du bruker. Når du senere slår sammen med en
fil fra en annen enhet, kommer det som er nyere der, tilbake. Det gjelder også
ting som mangler i kopien.

<details>
<summary>Mer om mappen</summary>

- Velg en tom mappe, eller mappen du brukte før. Appen rydder selv i undermappen `bilder`.
- Appen ber om passordet én gang hvis mappen er brukt av et annet
  Ting-register, for eksempel før du installerte appen på nytt.
- Appen slår sammen mappen og det som ligger i appen når du kobler til,
  og hver gang appen starter. Ingenting går tapt, se [Bruke flere
  enheter](#bruke-flere-enheter).
- Tannhjulet i topplinja blir brunt hvis lagringen til mappen stopper.
- Appen skriver ikke til mappen hvis den ikke klarer å lese `ting.json`.

</details>

### Hente registeret tilbake

Slik gjør du når appen er tom, for eksempel fordi nettleseren har slettet
dataene eller du har installert appen på nytt:

1. Trykk på «Hent et register du har fra før».
2. Trykk på «Velg» ved «Lagringsmappe» og velg mappen du brukte. Trykk på
   «Velg fil» ved «Importer til registeret» hvis du har en sikkerhetskopi.
3. Skriv passordet du brukte før.

Sjekk også at nettleseren ikke er satt til å slette data når du lukker den. I
Chrome står valget på siden `chrome://settings/content/siteData`.

---

## Bruke flere enheter

Du eksporterer registeret på én enhet og importerer det på den andre. Appen
slår sammen endringene felt for felt: Et bilde du legger til på iPhone og en
pris du retter på Mac, kommer med på begge enhetene.

1. **På iPhone:** Trykk på «Eksporter/del fil» ved «Eksporter registeret» i
   Innstillinger, og velg Mac under AirDrop.
2. **På Mac:** Fila havner i Nedlastinger. Dra den inn i Innstillinger i Ting,
   eller trykk på «Velg fil» ved «Importer til registeret» og velg den. Velg
   «Slå sammen».
3. **Tilbake til iPhone:** Trykk på «Eksporter fil» på Mac. Fila havner i
   Nedlastinger. Send den til iPhone med AirDrop fra Finder. Trykk på «Velg
   fil» ved «Importer til registeret» på iPhone, velg fila i Filer, og velg
   «Slå sammen».

Etter sammenslåingen sier appen hvor mange ting som er nye, endret og slettet.

- Hvert register har sin egen nøkkel, også med samme passord. Første gang du
  henter inn en fil eller en mappe fra en annen enhet, ber appen derfor om
  passordet du brukte der. Det gjelder både «Slå sammen» og «Erstatt alt».
  Etterpå deler enhetene nøkkel, og appen spør ikke igjen. Fra da av låser du
  opp begge enhetene med det passordet.
- Appen beholder den nyeste endringen hvis du har endret det samme feltet på
  begge enhetene, og sier fra om det.
- En ting du sletter, forsvinner også fra den andre enheten. Den blir likevel
  værende hvis du har endret den der etter at du slettet den.
- En gammel fil gjør ingen skade. Appen sier «Ingenting nytt» når fila ikke har
  noe du mangler.
- Et nytt passord følger med fila. Skriv det nye passordet når den andre
  enheten ber om det.
- Oppdater appen på begge enhetene. En eldre versjon henter ikke filer fra en
  nyere.

---

## Oppslag

### Søk

| Skriv | Finner |
|---|---|
| `sovepose` | Ord, tåler skrivefeil. Tall og koder må stemme nøyaktig |
| `strekkode=7038010009457` | Tingen med koden, også når den er skrevet med bindestrek eller som ISBN med 10 sifre |
| `"sovepose vinter"` | Nøyaktig frase |
| `-sommer` | Uten dette ordet |
| `s` | Én bokstav: Alle navn som begynner på s |
| `komfort<0`, `vekt>1000` | Mindre enn, større enn. Også `<=` og `>=` |
| `farge=rød` | Nøyaktig lik |
| `brensel:gass` | Inneholder |
| `kategori:tur` | Kategori som inneholder |
| `kjøpsdato<01.01.26` | Dato før |
| `har:bilde`, `har:vekt` | Har minst ett bilde, har en verdi i Vekt |
| `-har:vekt` | Mangler en verdi i Vekt |

Står navnet på egenskapen med mellomrom, setter du det i anførselstegn:
`"kjøpt hvor":komplett`.

### Felttyper

| Felttype | Slik |
|---|---|
| Tekst | Fritekst. Lenker blir klikkbare på tingens side |
| Valgliste | Velg blant verdiene som finnes, eller skriv en ny. Alternativene skilles med komma |
| Tall | Skriv bare tallet, `1250`, ikke `1250 gram`. Enheten gjelder hele kolonnen. Tallene står til høyre. Tall med fem sifre eller flere får mellomrom mellom tusenene, så et årstall står som 2003. Kolonner i kr summeres på den grå linja når minst én ting har en verdi |
| Dato | Skriv `19.09.26` |
| Plassering | Hele veien inn til en plass: `Loftsbod/Hylle 2/Boks 4`, eller med `>` eller `›`. Appen skriver det alltid som `Loftsbod › Hylle 2 › Boks 4`, og foreslår plassene du alt bruker |

> [!TIP]
> Skriv hele veien inn, ikke bare rommet. På mobilen trykker du deg inn ett
> nivå om gangen i stedet for å skrive. Da får du ett filter per nivå: Ett klikk på «Loftsbod» henter alt på loftet,
> uansett hvor dypt inne det står. Tre nivåer er nok til sted, sone og boks.

### Egenskaper for det Ting ikke har egne funksjoner for

| Vil du | Lag egenskapen |
|---|---|
| Vite hvem som eier hva | Valgliste «Eier»: Ett valg per person, og «Felles» |
| Vite hvem som har lånt noe | Tekst «Lånt til», tom når tingen er hjemme |
| Telle forbruksvarer | Tall «Antall» med enhet stk; `antall<2` finner det som er tomt |
| Merke tilstand | Valgliste «Status»: Ok, Skal repareres, Kast |
| Skille kjøpesum fra verdi | Tall «Verdi» i kr ved siden av «Kjøpesum» |
| Dele en kategori i typer | Valgliste «Type» som bare hører til kategorien, se [eksemplet](#en-kategori) |

### Innstillinger

Tannhjulet lengst til høyre i topplinja. Et navn med en liten pil ved siden av
viser mer når du trykker på det, for eksempel når du sist eksporterte.

| Valg | Gjør |
|---|---|
| Passord | «Velg passord» velger passordet. Knappen er rød til du har gjort det. «Endre» bytter passordet, og du skriver det du har nå, først |
| Husk passord | På: Appen åpner uten å spørre. Av: Appen spør om Face ID, Touch ID eller passordet, se [Velg et passord](#2-velg-et-passord). Gjelder bare enheten du bruker |
| Lås appen etter 10 minutter uten bruk | Slår den automatiske låsen av eller på. Vises bare når «Husk passord» er av |
| Bryt lang tekst i tabellen, Egenskaper i tabellen | Om lange verdier brytes, og om tabellen skal vise egenskapene alle kategoriene har. Navn vises alltid. Enheten husker valgene |
| Lagringsmappe | «Velg» kobler til en mappe (Chrome og Edge). Knappen er rød når ingen mappe er valgt. «Bytt» velger en annen mappe. Trykk på «Lagringsmappe» for å se mappen og når appen sist lagret, og for å koble fra |
| Importer til registeret | «Velg fil» henter en fil du har eksportert fra Ting, her eller på en annen enhet, se [Ta vare på dataene](#ta-vare-på-dataene) og [Bruke flere enheter](#bruke-flere-enheter). Trykk på navnet for å se når du sist importerte. Resultatet av en import vises der rett etterpå |
| Eksporter registeret | Hele registeret i én kryptert fil, som sikkerhetskopi eller for å flytte registeret til en annen enhet. Knappen heter «Eksporter/del fil» på iPhone og «Eksporter fil» på Mac og PC. Trykk på navnet for å se når du sist eksporterte |
| Les tekst på kvitteringer | Laster ned KI-modellene for tekstgjenkjenning, omtrent 45 MB. Når den er på, kan du lese inn mange kvitteringer samtidig, og kvitteringssymbolet på mobilen åpner kameraet med en gang. Nedlastingen slettes når du slår det av |
| Personvern, Kildekode | Nederst. Åpner dokumentene på GitHub. Linja under viser versjonen |

### Hurtigtaster

| Tast | Gjør |
|---|---|
| <kbd>⌘</kbd>+<kbd>K</kbd> / <kbd>Ctrl</kbd>+<kbd>K</kbd> | Åpner og lukker søket |
| En bokstav, når du ikke skriver i et felt | Starter et søk med den bokstaven |
| <kbd>Esc</kbd> | Lukker det du åpnet sist, slik «Avbryt» gjør: Et spørsmål, en liste, et panel eller søket. I søket tømmer den først teksten. Appen spør om du vil forkaste endringene i tabellen hvis ingenting annet er åpent |
| Piltastene | Flytter i lister og i rutenettet med symboler |
| <kbd>⌥</kbd>/<kbd>Alt</kbd>+<kbd>I</kbd> | Åpner Innstillinger |
| <kbd>⌥</kbd>/<kbd>Alt</kbd>+<kbd>+</kbd> | Åpner menyen under pluss: «Legg til ting» eller «Legg til egenskap» |
| <kbd>⌥</kbd>/<kbd>Alt</kbd>+<kbd>P</kbd> | Åpner «Ta med i utskriften». Trykk en gang til for å skrive ut |
| <kbd>⌥</kbd>/<kbd>Alt</kbd>+<kbd>←</kbd> eller <kbd>→</kbd> | Flytter kolonnen når du står på kolonnenavnet |
| <kbd>Enter</kbd> | Velger i en liste, lagrer en verdi på tingens side og legger til neste rad når du skriver i en ny rad i tabellen |

<kbd>⌥</kbd>/<kbd>Alt</kbd> med I, + eller P virker når du ikke skriver i et
felt. I et felt gir tastene tegn som ± og π.

---

## Hvis noe går galt

| Du ser | Det betyr | Gjør |
|---|---|---|
| Grønt oppdateringsikon i topplinja | En ny versjon er lastet ned og venter | Trykk på ikonet. Det snurrer til appen har lastet den nye versjonen |
| «Registeret er tomt», men du har registrert ting | Nettleseren har slettet dataene til appen | Se [Hente registeret tilbake](#hente-registeret-tilbake) |
| «Nettleseren kan slette registeret hvis enheten får lite plass.» | Nettleseren har ikke lovet å beholde dataene, og du har ikke valgt en mappe | Velg en lagringsmappe, eller ta en sikkerhetskopi |
| «Kunne ikke lese eller lagre i …» | Appen kommer ikke til mappen, eller `ting.json` er skadet. Appen har ikke skrevet over fila | Velg mappen på nytt |
| Brunt tannhjul | Lagringen til mappen har stoppet | Åpne Innstillinger og gi tilgang på nytt, eller velg mappen igjen |
| «Denne egenskapen finnes allerede» | Egenskapen finnes, men er skjult der du står | Kolonnen vises under meldingen. Endre den med pilen ved kolonnenavnet i stedet |
| «Lagre eller forkast endringene i tabellen først» | Du endrer egenskaper mens tabellen har ulagrede endringer | Trykk «Lagre» nederst, eller <kbd>Esc</kbd> og «Forkast endringene» |
| «Fant ingen strekkode i bildet» | Leseren fant ingen kode | Nærmere, rett forfra, uten refleks. Eller skriv tallene |
| «Ingen nettforbindelse» | Oppslaget av boka trenger nett | Trykk «Slå opp på nett» når du har nett igjen, eller skriv opplysningene selv |
| «Ingen passnøkler er tilgjengelige» når appen åpner | Enheten finner ikke passnøkkelen på enheten, for eksempel fordi den er slettet eller ligger i en passordbehandler | Trykk «Lukk» og lås opp med passordet. Slå så «Husk passord» på og av igjen |
| «Appen kunne ikke importere fila.» | Appen fikk ikke lagret innholdet fra fila | Prøv på nytt. Registeret og passordet er som før |
| «Fila er laget av et annet Ting-register» eller «Mappen … er laget av et annet Ting-register» | Hvert register har sin egen nøkkel, også med samme passord | Skriv passordet du brukte der. Appen spør bare denne ene gangen |
| «Fila er laget av en nyere versjon av Ting.» | Den andre enheten har en nyere versjon av appen | Trykk på oppdateringsikonet, og importer fila på nytt |
| «Klokka på den andre enheten går mer enn ett døgn foran.» | Dato eller klokkeslett er feil på den andre enheten | Rett dato og klokkeslett der. Til da regner appen endringene derfra som nyest |
| «Fant ingen ting på kvitteringen.» eller feil pris fra en kvittering | Bildet er skjevt, uskarpt eller kuttet | Trykk på det lille bildet av kvitteringen og velg «Juster hjørnene» eller «Ta nytt bilde». Ta bildet rett ovenfra med godt lys. Du kan også skrive radene selv |
| Glemt passordet | Ingen kan hente det frem igjen | Registeret åpner fortsatt på enheter som husker det. Sikkerhetskopier og filer kan ikke åpnes uten passordet |

---

## Personvern

Hva appen lagrer, hva som forlater enheten og rettighetene dine står i
[PERSONVERN.md](PERSONVERN.md). Den finnes også under Innstillinger › Om
appen.

Alt du skriver inn, skanner eller får tilbake fra et oppslag, behandles som
tekst, aldri som kode. Trusselmodellen står i `SECURITY.md` (engelsk).
