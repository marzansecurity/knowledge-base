---
titel: Mobeye-melder activeren en koppelen aan een klant in het Mobeye Portal
categorie: systemen-applicaties
tags: mobeye, installatie
samenvatting: Hoe je een nieuwe Mobeye-melder (CM4100) uit een veiligheidskast gebruiksklaar maakt: simkaart activeren, klantaccount aanmaken, de melder aan de klant koppelen, contactpersonen en berichten instellen, testen en de klant informeren.
type: procedure
landen: nl,be
kanaal: backoffice
---

## In het kort

Een **Mobeye** is de melder in de veiligheidskast die bij **brand of stroomuitval** alarm slaat:
het systeem belt, sms't of mailt de contactpersonen van de klant. De melder heeft een **eigen
simkaart** en wordt beheerd via het **Mobeye Portal** (https://marzan.telecontrolservices.com/,
met Marzan-logo). Een nieuwe melder werkt pas als jij hem daar hebt aangemeld.

Je doorloopt altijd dezelfde vier onderdelen:

1. **Simkaart activeren** met het Marzan-account.
2. **Klantaccount aanmaken** en de melder daaraan **koppelen**.
3. **Instellen** als de klant: testinterval, contactpersonen en berichtteksten.
4. **Testen** (stroomuitval en brandalarm) en de **klant informeren**.

Vier dingen onthoud je:

1. **Noteer het simkaartnummer vóór je de kaart in de melder plaatst.**
2. **De foutmelding "De simkaart is al in gebruik" is normaal** als je voor het eerst als klant
   inlogt. Er is dan niets mis — je moet de melder alleen nog koppelen (stap 7).
3. **Wijzigingen in de portal staan pas op de melder na een synchronisatie** (stap 12).
4. **Leg het simkaartnummer en het telefoonnummer van de melder vast in Magento.** Bij brand of
   stroomuitval belt het systeem de klant vanaf een Zweeds nummer, en elke simkaart heeft een
   eigen nummer.

> [!INFO]
> De screenshots komen uit een testaanmelding voor een fictieve klant, *TringTring B.V.*
> Namen, adressen, telefoonnummers en simkaartnummers op de foto's zijn **voorbeelden**, geen
> regels en geen gegevens van echte klanten om over te nemen.

---

## Wanneer heb je dit nodig?

- Er is een **nieuwe Mobeye-melder** (type **CM4100**, voorheen **CM4411**) geleverd met een
  simkaart, en die moet worden aangemeld voordat hij naar de klant gaat.

**Dit heb je nodig voordat je begint:**

- De melder, met **simkaart en batterijen geplaatst**.
- Het **simkaartnummer** (staat op het plastic kaartje, onder de barcode).
- De **klantgegevens**: naam, adres en de contactpersonen (naam, telefoonnummer, e-mailadres).
- De **inloggegevens van het Marzan-account** in het portal. Gebruikersnaam: *Marzan*. Het
  wachtwoord staat bewust niet in dit artikel: vraag het aan Martijn.
- Toegang tot de mailbox **orders@marzansecurity.com**: daar komen de bevestigingen en de
  activatielink binnen.
- **Je eigen 06-nummer**, voor de aanmelding en de test.

---

## De stappen

### Stap 1 — Noteer het simkaartnummer en maak de melder klaar

1. **Noteer het simkaartnummer** van het plastic kaartje, onder de barcode.
2. **Plaats de simkaart en de batterijen** in de melder. Controleer dat de melder is
   ingeschakeld en dat de **LED groen knippert**.

*Waarom:* het kaartje is de enige plek waar het nummer duidelijk op staat. Zit de kaart eenmaal
in de melder, dan moet je hem er weer uit halen om het nummer te lezen.

*Valkuil:* de simkaart in de melder stoppen vóór je het nummer hebt genoteerd.

---

### Stap 2 — Log in met het Marzan-account

1. Ga naar **https://marzan.telecontrolservices.com/**.
2. Log in met **gebruikersnaam *Marzan*** en het wachtwoord van het Marzan-account.
3. Je ziet het **Dashboard**. Het icoon van de **GSM** (het tabletje, met de paarse pijl op de
   foto) toont al je apparaten.

![Dashboard van het Marzan-account. De paarse pijl wijst naar het GSM-icoon waarmee je alle apparaten ziet.](/api/afbeelding/handleidingen/mobeye-portal/01.png)

*Waarom:* de simkaarten van nieuwe melders horen eerst bij het Marzan-account. Pas daarna ga je
ze aan een klant hangen.

---

### Stap 3 — Activeer de simkaart

1. Klik in de blauwe balk op **Toevoegen**.

   ![De blauwe menubalk met de knop Toevoegen omcirkeld.](/api/afbeelding/handleidingen/mobeye-portal/02.png)

2. Klik op **Activeer simkaart**.

   ![De pagina Apparaat toevoegen met de knop Activeer simkaart omcirkeld.](/api/afbeelding/handleidingen/mobeye-portal/03.png)

3. **Controleer nu eerst of het LED-lampje van de melder groen knippert.** Klik pas daarna op
   **Volgende**. Bij de eerste verbinding kan het enkele minuten duren voordat de LED knippert.

   ![Het groen knipperende LED-lampje in de melder, met een rode pijl erbij.](/api/afbeelding/handleidingen/mobeye-portal/04.png)

4. Vul het **simkaartnummer** in. Het hele nummer mag, of alleen de **laatste 8 cijfers**.
   Klik op **Volgende**.

   ![Het venster Activeren simkaart met het veld Simkaartnummer.](/api/afbeelding/handleidingen/mobeye-portal/05.png)

5. Er verschijnt een bevestigingsscherm. Vul in:
   - **Naam:** de klantnaam
   - **Locatie:** het adres

   Je kunt beide later nog wijzigen. Klik op **Volgende**. Vraagt het scherm om het
   **apparaat-type**, kies dan **CM4100** (dat type heette voorheen CM4411).

   ![Bevestigingsscherm met Naam en Locatie, ingevuld met het voorbeeld TringTring B.V. en een adres in Rotterdam.](/api/afbeelding/handleidingen/mobeye-portal/06.png)

6. Het volgende scherm toont het contract (in het voorbeeld *CM4100: SIM-kaart + portal 12
   maanden*). Klik op **Volgende**.

   ![Bevestigingsscherm met het contract CM4100: SIM-kaart + portal 12 maanden.](/api/afbeelding/handleidingen/mobeye-portal/07.png)

7. Het scherm *Dank voor uw aanmelding* verschijnt. Klik op **Sluiten**.

   ![Het scherm Dank voor uw aanmelding, met de knoppen Ga naar Betalen en Sluiten.](/api/afbeelding/handleidingen/mobeye-portal/08.png)

8. Je staat weer op het Dashboard. Klik bij **Apparaten** op het driehoekje, zodat die lijst
   **inklapt**. Klik daarna bij **Nog toe te wijzen apparaten** op het driehoekje, zodat die
   lijst **uitklapt**. Hier staat de melder die je zojuist hebt aangemaakt, onder de naam die
   je bij punt 5 hierboven hebt ingevuld.

   ![Dashboard met de uitgeklapte lijst Nog toe te wijzen apparaten: de melder staat onder de klantnaam en het adres.](/api/afbeelding/handleidingen/mobeye-portal/09.png)

9. Controleer in de mailbox **orders@marzansecurity.com**: daar staat een mail van *Mobeye
   Portal* met het onderwerp **Nieuw SIM contract**. Daarmee weet je dat het contract is
   aangemaakt.

   ![De mail Nieuw SIM contract van Mobeye Portal in de mailbox orders, met het simkaartnummer in de tekst.](/api/afbeelding/handleidingen/mobeye-portal/10.png)

*Waarom de naam en locatie goed invullen:* straks, bij stap 7, kies je de melder uit een lijst
van nog toe te wijzen apparaten. De klantnaam die je hier invult is hoe je hem daar herkent.

*Valkuil:* op **Volgende** klikken terwijl de LED niet groen knippert. De melder is dan nog niet
verbonden. Wacht, en controleer de LED eerst.

---

### Stap 4 — Maak het klantaccount aan

De klant krijgt een **eigen account** in het portal. Dat maak je aan via de inlogpagina.

1. **Log uit** en ga terug naar de inlogpagina.
2. Klik in de **blauwe balk** op **Sign up**.

   ![De inlogpagina van het portal, met Sign up in de blauwe balk.](/api/afbeelding/handleidingen/mobeye-portal/11.png)

3. Het aanmeldformulier verschijnt. **Alle velden zijn verplicht.**

   ![Het lege aanmeldformulier Sign Up, met alle verplichte velden rood omrand.](/api/afbeelding/handleidingen/mobeye-portal/12.png)

4. Vul in zoals hieronder.

   | Veld | Wat vul je in? |
   |---|---|
   | **Username** | De klantnaam zonder spaties en zonder leestekens. Voorbeeld: *TringTringBV* |
   | **Wachtwoord** | Postcode + huisnummer van de klant |
   | **E-mail** | **orders@marzansecurity.com** (dus niet het adres van de klant) |
   | **Phone Number** | Je **eigen 06-nummer** |
   | Overige velden | De gegevens van de klant: *Fullname*, *Contact Person*, *Address 1*, *ZIP*, *City*, *Country* en *Language* |

   ![Het ingevulde aanmeldformulier voor het voorbeeld TringTring B.V.: gebruikersnaam, naam, contactpersoon, adres, land Netherlands, e-mail orders@marzansecurity.com en taal Dutch.](/api/afbeelding/handleidingen/mobeye-portal/13.png)

5. Klik op **Sign Up**. Je krijgt de melding **Registration completed**. Klik op **Ok**.

   ![De melding Registration completed over het formulier.](/api/afbeelding/handleidingen/mobeye-portal/14.png)

*Waarom het e-mailadres van Marzan:* de activatielink en de bevestigingen gaan naar het adres
dat je hier invult. Zo ontvang jij ze en kun je de aanmelding afmaken.

*Valkuil:* het e-mailadres van de klant invullen. De activatielink komt dan niet bij jou binnen
en je kunt het account niet activeren.

---

### Stap 5 — Activeer het klantaccount via de mail

1. Open de mailbox **orders@marzansecurity.com**. Er staat een mail met het onderwerp **Your
   subscription to Marzan Security Portal** en een link om het account te activeren.
2. Klik op **Click here to activate your account**.

   ![De mail Your subscription to Marzan Security Portal, met de link Click here to activate your account.](/api/afbeelding/handleidingen/mobeye-portal/15.png)

3. Je komt **automatisch op de inlogpagina** uit.
4. Er komt ook een tweede mail binnen: **Account activated (Marzan Security Portal)**, met de
   bevestiging en de gebruikersnaam.

   ![De mail Account activated met de tekst dat de aanvraag is bevestigd en de gebruikersnaam.](/api/afbeelding/handleidingen/mobeye-portal/16.png)

---

### Stap 6 — Log in als klant (en laat je niet gek maken door de foutmelding)

1. **Log in** met de gegevens die je zojuist hebt ingevuld (de gebruikersnaam en het wachtwoord
   van het klantaccount).
2. Er verschijnt een **welkomstvenster** met uitleg. Klik op **Ok**.

   ![Het welkomstvenster van het portal met de stappen voor het aanmelden van een apparaat.](/api/afbeelding/handleidingen/mobeye-portal/17.png)

3. Het systeem vraagt weer om het **simkaartnummer**. Het onthoudt het meestal, dus het staat
   vaak al klaar.

   ![Het venster Activeren simkaart, met het onthouden simkaartnummer als suggestie onder het veld.](/api/afbeelding/handleidingen/mobeye-portal/18.png)

4. Je krijgt de melding **"De simkaart is al in gebruik, of niet bekend"**. Dat lijkt een fout,
   maar **dat is het niet**. De simkaart is al geactiveerd onder het Marzan-account.

   ![De foutmelding: de simkaart is al in gebruik, of niet bekend.](/api/afbeelding/handleidingen/mobeye-portal/19.png)

5. Klik op **Ok**, dan op **Sluiten**, en **log uit**.

*Waarom:* zo controleer je dat het klantaccount is geactiveerd en dat inloggen werkt. De melding
komt doordat de simkaart al onder het Marzan-account is geactiveerd. De koppeling aan het
klantaccount leg je in stap 7.

*Valkuil:* de melding opvatten als een echte fout en de simkaart opnieuw proberen te activeren
of opnieuw beginnen. Je hoeft alleen nog te koppelen.

---

### Stap 7 — Koppel de melder aan het klantaccount

Nu hang je de nog toe te wijzen melder aan het klantaccount. Dat doe je **met het Marzan-account**.

1. **Log in met het Marzan-account.**
2. Ga naar **Dashboard**. Onder **Klanten** staat nu de klant die je zojuist hebt aangemaakt.

   ![Het Dashboard met de lijst Klanten, waarin TringTringBV staat gemarkeerd.](/api/afbeelding/handleidingen/mobeye-portal/20.png)

3. Klik aan de **rechterkant** op de **twee pijltjes** (naast de klant).

   ![De klant TringTringBV met een pijl naar het pijltjes-icoon, en het venster Apparaat toekennen.](/api/afbeelding/handleidingen/mobeye-portal/21.png)

4. Kies in de lijst **Device** de **juiste melder** en klik op **Ok**.

   ![De keuzelijst Device in het venster Apparaat toekennen, met de melder TringTring B.V. geselecteerd.](/api/afbeelding/handleidingen/mobeye-portal/22.png)

5. **Log uit** het Marzan-account en **log in als klant**. Je ziet nu de pagina van de melder,
   met **Status & Historie** en daaronder de onderdelen **Apparaatinstellingen**,
   **Alarmdoormelding** en **Berichtteksten**.

   ![De pagina van de melder in het klantaccount: Status en Historie, met daaronder Apparaatinstellingen, Alarmdoormelding en Berichtteksten.](/api/afbeelding/handleidingen/mobeye-portal/23.png)

*Waarom het Marzan-account:* alleen daar zie je alle klanten en alle nog toe te wijzen
apparaten.

*Valkuil:* de **verkeerde melder** kiezen. In de lijst staan **alle** apparaten die nog niet
zijn toegewezen, ook die van andere klanten. Herken de juiste aan de naam die je bij stap 3 hebt
ingevuld.

---

### Stap 8 — Stel het testinterval in

Je bent ingelogd als klant. Nu stel je de melder in.

1. Open **Apparaatinstellingen**.
2. Zet **Test interval (dagen)** op **1**.

*Waarom:* de melder stuurt zo elke dag een testmelding naar het portal. Blijft die uit, dan
krijgen de contactpersonen een **servicebericht** over een gemiste testmelding.

---

### Stap 9 — Stel de contactpersonen in

Dit zijn de mensen die gebeld of gemaild worden bij een melding. Een contactpersoon moet eerst
**als contact bestaan** (via het **+** of via het tabblad **Contacten**) voordat je hem aan de
melder koppelt.

**Eerst jezelf, om te testen**

1. Open **Alarmdoormelding**. Klik bij **Contactpersonen voor meldingen** op het **+**.

   ![Het onderdeel Alarmdoormelding met het plusje bij Contactpersonen voor meldingen omcirkeld.](/api/afbeelding/handleidingen/mobeye-portal/24.png)

2. Kies in de lijst **eerst je eigen telefoonnummer**, zodat je straks kunt testen. Het staat al
   in de lijst: het is het 06-nummer dat je bij de aanmelding hebt ingevuld.

   ![Het venster Beheer Contactpersonen met de keuzelijst Contactpersoon.](/api/afbeelding/handleidingen/mobeye-portal/25.png)

3. Vink **deze opties** aan en klik op **Opslaan**.

   ![Beheer Contactpersonen met aangevinkt: bij Alarm Spraakoproep, SMS en Email, bij Service SMS en Email.](/api/afbeelding/handleidingen/mobeye-portal/26.png)

   | | Alarm | Service |
   |---|---|---|
   | Spraakoproep (1 credit) | aan | niet beschikbaar |
   | SMS (1 credit) | aan | aan |
   | Email | aan | aan |
   | App-bericht | uit | uit |

**Daarna de contactpersonen van de klant**

4. Klik opnieuw op het **+** bij **Contactpersoon**, om een nieuw contact aan te maken.

   ![Het venster Beheer Contactpersonen met het plusje naast Kies Contact omcirkeld.](/api/afbeelding/handleidingen/mobeye-portal/27.png)

5. Vul **Naam**, **Telefoonnummer** en **E-Mail** van de contactpersoon in. Vink dezelfde
   opties aan als in de tabel hierboven en klik op **Opslaan**.

   ![Een nieuw contact aanmaken met Naam, Telefoonnummer en E-Mail, en dezelfde opties aangevinkt.](/api/afbeelding/handleidingen/mobeye-portal/28.png)

6. **Herhaal dit voor elke contactpersoon** van de klant. Uiteindelijk zie je ze allemaal in het
   overzicht onder **Contactpersonen voor meldingen**.

   ![Overzicht van reeds ingevoerde contactpersonen onder Contactpersonen voor meldingen, met per persoon de pictogrammen voor telefoon, sms en e-mail.](/api/afbeelding/handleidingen/mobeye-portal/29.png)

**Wat is wat**

- **Alarmberichten** zijn meldingen bij een alarm: per **telefoon, sms en e-mail**.
- **Serviceberichten** zijn waarschuwingen over **gemiste testmeldingen** en **lage
  batterijspanning**.

*Waarom ook serviceberichten:* zonder serviceberichten merkt niemand dat de melder geen
testmeldingen meer stuurt of dat de batterij bijna leeg is.

*Valkuil:* een contactpersoon alleen voor alarm instellen en niet voor service. Een lege batterij
of een melder die geen testmeldingen meer stuurt, valt dan pas op als er een alarm had moeten
komen.

---

### Stap 10 — Stel de berichtteksten in

De berichtteksten bepalen wat de contactpersoon hoort of leest bij een alarm. Je stelt ze
**apart** in voor het **brandalarm** en voor de **stroomuitval**.

1. Open **Berichtteksten**.
2. Klik op het **bewerk-icoon** (het potlood, met de paarse pijl op de foto).
3. Pas de tekst aan en sla op.

![Het onderdeel Berichtteksten met twee voorbeeldteksten: brand alarm accukast showroom kapittelweg en uitval stroom accukast showroom kapittelweg.](/api/afbeelding/handleidingen/mobeye-portal/30.png)

Op de foto zie je de opbouw van een **voorbeeld**: *brand alarm accukast [locatie]* en *uitval
stroom accukast [locatie]*.

> [!WARNING]
> **Bij brand of stroomuitval belt het systeem vanaf een Zweeds GSM-nummer.** Elke simkaart
> heeft een eigen nummer. **Noteer het simkaartnummer en het telefoonnummer van de melder in
> Magento, in de ordergegevens van de klant.** Zo kun je later terugvinden bij welke klant een
> nummer hoort.

---

### Stap 11 — Informeer de klant

Wat de klant moet weten, zit op drie plekken in het portal.

**De gebruikersnaam**

1. Klik in de blauwe balk op **Account**. Je ziet de pagina **Account gegevens**.
2. De gebruikersnaam staat bij **Gebruikersnaam**.

   ![De pagina Account gegevens met de pijl naar Account in de menubalk en naar het veld Gebruikersnaam.](/api/afbeelding/handleidingen/mobeye-portal/31.png)

**Het wachtwoord**

3. De klant kan zijn wachtwoord zelf wijzigen onder **Account gegevens**, via **Wijzig
   wachtwoord**. Adviseer een wachtwoord van **12 tekens of langer**.

   ![Account gegevens, onderdeel Persoonlijke gegevens, met de pijl naar de knop Wijzig wachtwoord.](/api/afbeelding/handleidingen/mobeye-portal/32.png)

**Het telefoonnummer van de melder**

4. Open **Apparaatinstellingen**. Bij **Tel. nummer** staat het nummer van de melder.
   **Iedere melder heeft een eigen, uniek nummer.** Noteer het juiste nummer.

   ![Apparaatinstellingen met bij Apparaat de regel Tel. nummer, waarop de paarse pijl wijst.](/api/afbeelding/handleidingen/mobeye-portal/33.png)

**De mail aan de klant**

5. **Mail de klant de inloggegevens** met het **ticketsjabloon** *Inloggegevens Portal SafetyFirst
   Brandbeveiliging Pro*. Kies het in de zijbalk onder **Ticketsjablonen**.

   ![De zijbalk Ticketsjablonen met het onlangs gebruikte sjabloon Inloggegevens Portal SafetyFirst Brandbeveiliging Pro.](/api/afbeelding/handleidingen/mobeye-portal/34.png)

*Waarom het telefoonnummer erbij:* de klant kan dan het nummer waarvan hij gebeld wordt herkennen
en opslaan.

*Valkuil:* het nummer van een andere melder doorgeven. Het nummer verschilt per melder.

---

### Stap 12 — Zorg dat de instellingen op de melder komen (synchroniseren)

Alles wat je in het portal instelt, staat daar eerst alleen **klaar**. Het moet daarna nog
**overgezet worden naar de melder zelf**. Dat gebeurt niet vanzelf op het moment dat je opslaat:
**de melder start de communicatie**, en dat doet hij na:

1. **Iedere melding** naar het portal (bijvoorbeeld een testmelding of een alarm).
2. Het **opnieuw aansluiten van de stroom** of het **plaatsen van batterijen**.
3. **5 seconden indrukken van de knop** aan de voorkant van de melder.
4. Ontvangst van een **SYNC-commando** (de knop in het blok *Instellingen* in het portal). Dit
   werkt **alleen bij externe spanning**.

Tijdens de dataoverdracht knippert de LED **snel groen**. Een melder op batterijen laat bij het
zoeken naar het netwerk eerst **groen en rood** knipperen.

*Waarom:* de melder bepaalt zelf wanneer hij contact zoekt met het portal. Wil je dat een
wijziging nu doorkomt, dan zet je de melder zelf aan het werk met één van bovenstaande manieren.

*Valkuil:* instellingen wijzigen in het portal en ervan uitgaan dat de melder ze meteen gebruikt.
De melder werkt met de oude instellingen tot hij gesynchroniseerd heeft.

---

### Stap 13 — Alleen bij doormelding naar een meldkamer (PAC)

Dit geldt **alleen** als de melder doormeldt naar een **meldkamer (PAC)**. Meldt hij alleen door
naar de contactpersonen van de klant, dan sla je deze stap over.

1. **Marzan** stuurt het **prom-nummer** en de **PAC-gegevens** naar **info@mobeye.nl**, na de
   inrichting van het apparaat.
2. **Mobeye** richt de doormelding in, stuurt een **testmelding naar de PAC** en **bevestigt dat
   per mail aan Marzan**.
3. **Marzan** voert een **stroomuitval- en brandtest** uit (zie stap 14) en **belt vervolgens de
   PAC** om te verifiëren dat de test-, stroomuitval- en brandmelding goed zijn aangekomen.
4. Na aankomst bij en installatie door de klant **belt de klant de meldkamer** om het
   **prom-nummer uit "test" te halen**.

*Waarom de klant zelf belt:* het prom-nummer staat tijdens de inrichting en de test bij de
meldkamer op "test". De klant haalt het daar zelf uit nadat de kast is geïnstalleerd.

*Valkuil:* de klant er niet op wijzen dat hij de meldkamer nog moet bellen. Het prom-nummer blijft
dan in "test".

---

### Stap 14 — Test de veiligheidskast

Voer **minimaal een stroomuitvaltest en een brandalarmtest** uit.

- **Stroomuitval:** trek de stekker uit het stopcontact en steek hem na **30 seconden** weer terug.
- **Brandalarm:** druk **minimaal 5 seconden** op de **grote knop van de hittemelder**.

Na de testen blijft de LED **snel groen** knipperen: dat is de communicatie naar het portal.
**Controleer daarna of alle alarmberichten zichtbaar zijn in het portal, onder "Historie".**

*Waarom:* pas als de berichten in de Historie staan, weet je dat de melder het portal bereikt.
Omdat je jezelf als contactpersoon hebt ingesteld, zie je ook meteen of de oproep, de sms en de
mail bij jou aankomen.

*Valkuil:* de test overslaan, of niet in de historie kijken. Je weet dan niet of de klant bij een
echte brand wordt gebeld.

---

## Overzicht van de hele flow

```
Melder + simkaart binnen
   │
   ▼
1. Noteer het simkaartnummer, plaats simkaart + batterijen (LED knippert groen)
   │
   ▼
2-3. Marzan-account: Toevoegen → Activeer simkaart → naam + locatie van de klant
   │      (mail "Nieuw SIM contract" in orders@)
   ▼
4-5. Sign up: klantaccount aanmaken → activeren via mail in orders@
   │
   ▼
6. Inloggen als klant → "simkaart al in gebruik" = normaal → uitloggen
   │
   ▼
7. Marzan-account: Dashboard → Klanten → pijltjes → juiste melder kiezen
   │
   ▼
8-10. Als klant: testinterval 1 · contactpersonen · berichtteksten
   │
   ▼
11. Klant informeren (gebruikersnaam, wachtwoord, nummer van de melder, sjabloonmail)
   │
   ▼
12. Synchroniseren → 13. (alleen PAC) prom-nummer + test → 14. Test + controle in Historie
```

---

## Veelgemaakte fouten

| Fout | Gevolg |
|---|---|
| Het simkaartnummer niet noteren voordat de kaart in de melder zit | Je moet de kaart er weer uit halen om het nummer te lezen |
| Op *Volgende* klikken terwijl de LED niet groen knippert | De melder is nog niet verbonden; wacht en controleer de LED eerst |
| Het e-mailadres van de klant invullen bij het aanmaken van het klantaccount | De activatielink en bevestigingen komen niet in orders@ binnen en je kunt het account niet activeren |
| De melding "simkaart is al in gebruik" opvatten als een echte fout | Je begint opnieuw of probeert de kaart opnieuw te activeren, terwijl je alleen nog moet koppelen |
| Bij *Apparaat toekennen* de verkeerde melder kiezen | De melder hangt aan de verkeerde klant, en de alarmen gaan naar de verkeerde contactpersonen |
| Contactpersonen alleen voor alarm instellen, niet voor service | Niemand hoort van een gemiste testmelding of een lage batterij |
| Instellingen in het portal wijzigen en niet synchroniseren | De melder blijft werken met de oude instellingen |
| Het Zweedse nummer van de melder niet in Magento vastleggen | Niemand weet welk nummer belt bij brand of stroomuitval, en bij welke klant het hoort |
| Bij een PAC-doormelding niet melden dat de klant de meldkamer moet bellen | Het prom-nummer blijft in "test" staan |
| De test overslaan of niet in de Historie kijken | Je weet niet of de klant bij een echte brand wordt gebeld |

---

## Gerelateerde artikelen

- *Welke elektrische aansluiting heeft een AccuKluis nodig?* — de stroomaansluiting van de kast
  zelf.
- *Magento backend-velden voor orderopvolging* — waar je gegevens bij een order vastlegt.
- *Welk kanaal gebruik ik waarvoor? Klant, leverancier en finance* — wanneer je de klant per mail
  of ticket benadert.

---

## Nog te controleren door Martijn

1. **Wachtwoord van het Marzan-account.** In het Word-document stond het wachtwoord in leesbare
   tekst. Ik heb het hier weggelaten. Waar moeten collega's het vinden (bijvoorbeeld de
   wachtwoordmanager)? En wil je het wachtwoord wijzigen, nu het in een Word-bestand op OneDrive
   heeft gestaan?
2. **Volgorde.** Het document begint met *"Eerst account maken voor eindklant! en inloggen via
   het klantaccount"*, maar de uitgeschreven stappen activeren eerst de simkaart onder het
   Marzan-account en maken daarna pas het klantaccount aan. Ik heb de uitgeschreven stappen
   aangehouden. Klopt dat, of kan het klantaccount ook vóór de simkaartactivatie? En is het
   inloggen als klant in stap 6 nodig voor de koppeling, of mag je daarna meteen naar stap 7?
3. **Gebruikersnaam.** In het document staat: *"Klantnaam zonder spaties, 1e letter en zonder
   leestekens"*. Er ontbreekt een woord achter *1e letter*. Hoofdletter? En wat doe je als de
   naam al bestaat?
4. **Eerste wachtwoord.** Het document zegt *postcode + huisnummer*. In het voorbeeld (Overtoom
   516-4, 1054 KL) zijn dat 9 tekens, terwijl de klant later wordt geadviseerd een wachtwoord van
   12 tekens of langer te kiezen. Is dat zo bedoeld? Hoort de toevoeging (*-4*) erin, en de
   postcode met of zonder spatie en hoofdletters? Moet de klant het meteen wijzigen?
5. **Je eigen 06-nummer.** Het document zegt dat je je eigen nummer als eerste contact koppelt
   om te testen. Haal je jezelf na de test weer weg als contactpersoon? Anders belt het systeem
   bij een echt alarm ook jou. Op de foto van het overzicht (stap 9) staat een medewerker nog
   tussen de contactpersonen. En klopt het dat je tijdens de test zelf let op de oproep, sms en
   mail (stap 14)?
6. **Betalen.** In het scherm *Dank voor uw aanmelding* staat naast *Sluiten* ook een knop
   *Ga naar Betalen*. Het document zegt *Sluiten*. Wie betaalt het contract (12 maanden, per
   maand), hoe gaat dat, en moet je ooit op *Ga naar Betalen* klikken?
7. **Credits.** Spraakoproepen en sms'jes kosten elk 1 credit. Hoe komen er credits bij, wie
   betaalt ze, en welk waarschuwingsniveau (het veld *Credit waarschuwings niveau* bij Account
   gegevens) stel je in?
8. **Magento.** In welk veld van de order leg je het simkaartnummer en het telefoonnummer van de
   melder vast? In *Magento backend-velden voor orderopvolging* staat daar niets over.
9. **Testinterval 1.** Standaard staat het op 7 dagen. Klopt mijn uitleg dat 1 dag bedoeld is
   om een gemiste testmelding snel op te merken, of is er een andere reden?
10. **Meldkamer (PAC).** Wat is het *prom-nummer* en waar vind je het? Welke PAC-gegevens stuur je
    precies naar info@mobeye.nl, en welk telefoonnummer van de PAC bel je voor de verificatie?
11. **E-mailsjabloon.** In welk systeem staat het ticketsjabloon *Inloggegevens Portal SafetyFirst
    Brandbeveiliging Pro* (Zoho Desk?), en wat staat er precies in: het wachtwoord, het nummer
    van de melder? In de screenshot staat de naam met een typfout (*Branbdbeveiliging*).
12. **Volgorde klant informeren.** In het document staat het informeren van de klant vóór de
    synchronisatie en de test. Mail je de klant de inloggegevens vóór of ná de test?
13. **Producten en landen.** In welke producten zit een Mobeye (alleen de SafetyFirst
    Brandbeveiliging Pro / AccuKluis?), en geldt dit ook voor het VK? Ik heb nu *nl, be*
    aangehouden. En wat doe je bij een oudere melder van het type CM4411? Die staan nog in het
    portal.
14. **Als het misgaat.** Wat doe je als de LED niet groen gaat knipperen of het simkaartnummer
    niet wordt gevonden? De portaltekst verwijst naar de *Help*-pagina: mail je dan Mobeye, en
    zo ja, naar welk adres?
15. **Privacy in de screenshots.** Op een paar foto's staan namen en onderwerpen van andere
    klanten in de Outlook-lijst, en een testklant met telefoonnummers. Wil je dat ik die
    uitknip of onherkenbaar maak?
