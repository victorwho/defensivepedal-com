---
title: "Cum se compară cei peste 100 de factori de risc ai Defensive Pedal cu indicațiile pentru bicicletă din Google Maps"
description: "Defensive Pedal, aplicația noastră, evaluează fiecare stradă după riscul pentru bicicliști cu peste 100 de factori. În 10.149 de trasee din orașe românești, traseele ei au avut risc modelat mai mic decât indicațiile pentru bicicletă din Google Maps la 99 din 100, de 2,1 ori mai mic în medie. O singură țară, risc modelat, nu răniri."
image: "https://defensivepedal.tech/feature%20graphic_8May26.png"
---

# Cum se compară cei peste 100 de factori de risc ai Defensive Pedal cu indicațiile pentru bicicletă din Google Maps

Defensive Pedal, aplicația noastră, evaluează fiecare stradă după riscul pentru bicicliști cu peste 100 de factori. În 10.149 de trasee din orașe românești, traseele ei au avut risc modelat mai mic decât indicațiile pentru bicicletă din Google Maps la 99 din 100, de 2,1 ori mai mic în medie. O singură țară, risc modelat, nu răniri.

Actualizat pe 7 decembrie 2026 · Victor Rotariu · [Cum se calculează scorul](https://defensivepedal.tech/ro/methodology)

## Pentru ce alege o aplicație de hărți un traseu cu bicicleta?

Fiecare aplicație e făcută pentru o anumită treabă, iar traseul o urmează. Google Maps e făcut să găsească cel mai rapid traseu cu bicicleta. Komoot e făcut să transforme o tură, o drumeție sau o alergare într-o ieșire, cu recomandări din comunitate și un planificator de trasee. OsmAnd e făcut pentru hărți și navigație offline.

Google și-a descris de câteva ori, cu propriile cuvinte, indicațiile pentru bicicletă. La lansarea lor, ca versiune beta în SUA, Google scria că algoritmul său e [ponderat să prefere puternic pistele pentru biciclete](https://maps.googleblog.com/2010/03/its-time-to-bike.html) și că prioritizează străzile cu benzi pentru biciclete (blogul Google Maps, 2010). În 2020 a spus că folosește [învățare automată, imagini, date de la autorități și contribuții din comunitate](https://blog.google/products/maps/ride-easy-new-biking-features-google-maps/) și că ține cont de diverse forme de benzi pentru biciclete și de străzile din apropiere mai puțin prietenoase cu bicicliștii, cum ar fi tunelurile, scările și suprafețele proaste (Google, The Keyword, 2020).

[Paginile de ajutor actuale](https://support.google.com/maps/answer/144339?hl=en&co=GENIE.Platform%3DAndroid) ale Google explică cum obții indicații pentru bicicletă și ce înseamnă culorile stratului pentru biciclete. Nu spun cum sunt alese traseele azi, iar Google nu a publicat cum cântărește traficul. Putem compara traseele pe care le produc cele două aplicații, nu felul în care funcționează pe dinăuntru motorul de rutare Google.

## Ce e o evaluare a riscului?

Un număr pentru fiecare porțiune de stradă, care spune cât de riscantă e pentru cineva pe bicicletă în comparație cu alte străzi. Îl calculăm la fel peste tot, așa că o stradă din Lyon și una din București stau pe aceeași scară. Aplicația îl arată pe trei niveluri: risc mai mic, obișnuit și ridicat.

Rețeaua de străzi vine din [OpenStreetMap](https://www.openstreetmap.org/copyright), o hartă făcută de cartografi voluntari și publicată ca date deschise, sub licența ODbL, de Fundația OpenStreetMap. Peste ea adăugăm propriul nostru model al traficului auto de pe fiecare stradă, un model care estimează marcajele vopsite care lipsesc de pe hartă, date de altitudine și pericolele raportate de bicicliști. Cât de detaliată e o evaluare depinde de datele OpenStreetMap din zonă, care se îmbunătățesc pe măsură ce bicicliștii raportează pericole.

## Ce factori intră în evaluare și de ce?

Cei peste 100 de factori se împart în șapte familii. Pentru fiecare, mai jos: ce cuprinde, în ce direcție împinge evaluarea și ce cercetare din afară o face plauzibilă. Acea cercetare nu e o dovadă că scorul nostru funcționează; dovada e propria noastră verificare pe date despre accidente, mai jos.

### Traficul auto

Volumul traficului, limitele de viteză, „stresul drumului” (viteza înmulțită cu numărul de benzi), accesul vehiculelor de peste 7,5 tone, numărul de benzi și sensul unic. Mai mult trafic, viteză mai mare, mai multe benzi și accesul camioanelor împing evaluarea în sus. Viteza și volumul cântăresc cel mai mult.

Viteza contează pentru că decide cât de puternic e un impact. [Fișa informativă a Organizației Mondiale a Sănătății despre rănirile din trafic](https://www.who.int/news-room/fact-sheets/detail/road-traffic-injuries) (2026) spune că fiecare creștere cu 1% a vitezei medii aduce o creștere cu 4% a riscului de accident mortal și cu 3% a riscului de accident grav. E un rezumat global, pentru toți participanții la trafic.

Clasificarea străzilor după viteză, benzi și separare e o idee consacrată. [Metoda „nivelului de stres al traficului”](https://transweb.sjsu.edu/sites/default/files/1005-low-stress-bicycling-network-connectivity.pdf), publicată de Mekuria, Furth și Nixon la Mineta Transportation Institute în 2012, împarte străzile în patru niveluri după benzi, viteza traficului și cât de separat e spațiul pentru biciclete. E o metodă de clasificare, construită pe un oraș din SUA, și nu măsoară riscul de accident.

Accesul vehiculelor grele e acolo din cauza statisticilor. În UE, coliziunile cu vehicule grele de marfă reprezintă 9% din decesele bicicliștilor, potrivit [raportului PIN Flash 50 al European Transport Safety Council](https://etsc.eu/wp-content/uploads/PINFLASH_50_FINAL.pdf) (2026, date raportate de poliție, media 2022-2024). La Londra, [Transport for London a raportat](https://tfl.gov.uk/info-for/media/press-releases/2021/january/london-freight-should-apply-for-a-direct-vision-standard-safety-permit-as-enforcement-begins) în 2021 că, între 2018 și 2020, camioanele au fost implicate în 41% din coliziunile în care au murit bicicliști, deși reprezentau puțin peste 3% din trafic.

### Tipul drumului

De la marile artere până la străzile rezidențiale. O clasă de drum mai mare împinge evaluarea în sus.

### Infrastructura pentru biciclete

Piste separate, benzi vopsite, rețele pentru biciclete, reguli care obligă la folosirea pistei alăturate, drumuri închise mașinilor și spații verzi unde mersul cu bicicleta e permis. Acestea împing evaluarea în jos, în măsuri diferite.

Așa cum le punctează modelul nostru, o pistă separată de mașini printr-o bordură sau o barieră primește cel mai mult credit. O bandă vopsită ajută pe o stradă cu 30 până la 40 km/h, dar contează puțin lângă trafic rapid. O bandă de recomandare cu linie întreruptă, pe care șoferii o pot folosi, e punctată ca drum obișnuit. Acolo unde o pistă separată merge pe lângă un drum mare, pista e evaluată separat și de obicei are risc mic, chiar dacă partea carosabilă are risc ridicat.

Două studii observaționale din orașe canadiene merg în aceeași direcție cu creditul cel mai mare. La Toronto și Vancouver, [Teschke și colegii](https://pmc.ncbi.nlm.nih.gov/articles/PMC3519333) (American Journal of Public Health, 2012) au găsit că pistele separate au avut cel mai mic risc de rănire din 14 tipuri de traseu, aproximativ o nouime din cel de pe străzile aglomerate cu mașini parcate și fără infrastructură pentru biciclete. La Montreal, [Lusk și colegii](https://doi.org/10.1136/ip.2010.028696) (Injury Prevention, 2011) au găsit un risc de rănire mai mic pe șase piste separate decât pe străzi comparabile, un risc relativ de 0,72. Ambele arată asocieri, nu cauze dovedite, și măsoară lucruri diferite.

### Geometria și suprafața

Lățimea, tipul și calitatea suprafeței, panta, curbura drumului și defectele, cum ar fi gropile. Curbele, urcările și coborârile abrupte, gropile și suprafețele proaste împing evaluarea în sus.

### Regulile de acces

Regulile din fiecare țară despre unde au voie bicicletele. Ele decid unde te poate trimite motorul de rutare.

### Intersecțiile

Cu semafor sau fără, sens giratoriu sau nu, câte străzi se întâlnesc, unghiurile dintre ele și numărul de benzi. Tipul intersecției schimbă evaluarea. La intersecții se întâmplă multe răniri: în UE, în 2023, 33% din decesele bicicliștilor au avut loc la intersecții, dublu față de ceilalți participanți la trafic, potrivit [fișei Comisiei Europene despre bicicliști din 2025](https://road-safety.transport.ec.europa.eu/document/download/b1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf) (date din 2023). De aceea intersecțiile sunt în model. Mai jos, secțiunea despre ce a confirmat verificarea pe date despre accidente spune ce a găsit la intersecții.

### Elementele speciale

Tunelurile, podurile, șinele de tren și de tramvai și tipul de parcare de pe stradă. Tunelurile și podurile împing evaluarea în sus, la fel și șinele de tren și de tramvai. În același studiu canadian, șinele de tramvai sau de tren au fost asociate cu un risc de rănire mai mare decât pe străzile de referință (raport al șanselor 3,0).

## Ce a confirmat verificarea pe date despre accidente și ce nu?

Când am verificat scorul pe date despre accidente, unele legături s-au confirmat, iar altele nu au putut fi confirmate.

Primul: intersecțiile. De-a lungul străzilor, verificarea a confirmat legătura scorului cu rănirile grave. La intersecții nu a putut-o confirma, în 1.320 de locuri. E o limită a ceea ce putea detecta verificarea, nu un semn că intersecțiile nu contează: tipul intersecției face parte din fiecare evaluare. Nu spunem că aplicația face intersecțiile mai ușoare sau că le ocolește.

Al doilea: panta și suprafața drumului. În model, pantele abrupte și suprafețele proaste cresc evaluarea. Verificarea pe date despre accidente nu a găsit o legătură măsurabilă între vreuna dintre ele și răniri, așa că nu le prezentăm ca confirmate. Studiul canadian de mai sus a găsit pantele la vale asociate cu mai multe răniri. Verificarea noastră nu a găsit o legătură pentru pantă. Le raportăm pe amândouă și nu tranșăm aici.

## Cum devine o evaluare un traseu?

Motorul de rutare adună evaluările de pe fiecare drum posibil între punctul de plecare și destinație și îl alege pe cel cu totalul cel mai mic.

Tu alegi cât de prudent e traseul: cât de mult ocolești pentru o stradă mai liniștită, de la traseul cu cel mai mic risc la un echilibru cu viteza. Poți schimba setarea oricând. Îi spui aplicației o singură dată dacă mergi cu bicicleta electrică, dacă vrei să eviți dealurile sau dacă vrei traseul direct, iar fiecare traseu ține cont de asta. Alegerea traseului direct reduce ponderea pe care traseul o dă riscului.

Aplicația explică de ce un traseu are risc mai mic. Bicicliștii pot raporta un pericol, de exemplu o groapă, cu o atingere, iar ceilalți îl văd. Aplicația arată alerte de pericol în timpul turei și poate schimba traseul pe drum.

## Ce arată comparația și ce nu arată

Arată un singur lucru. Am plănuit 10.149 de trasee între puncte aleatorii din orașe din România în ambele aplicații. Traseele noastre au avut un risc modelat mai mic decât indicațiile pentru bicicletă din Google Maps la 99 din 100 și de 2,1 ori mai mic în medie.

Nu arată mai mult de atât. Nu am testat nicio altă aplicație, așa că acest articol face comparația doar cu Google Maps; un articol separat se uită la alte aplicații de hărți. Traseele au fost doar în orașe din România. Au legat puncte aleatorii, deci nu le-a parcurs nimeni. Riscul de pe ambele părți a fost măsurat cu propriul nostru scor, deci testul nu numără nicio rănire. Și judecă traseele Google după un criteriu pentru care motorul Google nu a fost făcut: Google Maps e făcut să găsească cel mai rapid traseu, iar noi am măsurat riscul. O lectură corectă: când ceri risc mic, primești risc mai mic după măsura noastră.

Pagina noastră despre [dacă Google Maps e bun pentru trasee cu bicicleta](https://defensivepedal.tech/ro/apps/google-maps-pentru-bicicleta/) privește aceeași comparație din partea biciclistului.

## Cum a fost verificat scorul pe date despre accidente și unde nu?

Separat de testul de rutare, am comparat scorul cu date oficiale despre accidente din cinci țări europene: Germania, Elveția, Belgia, Franța și Spania. Pe drumurile pe care scorul nostru le evaluează cel mai prost, bicicliștii au fost răniți grav de aproximativ două ori mai des pe călătorie decât pe drumurile pe care le evaluează cel mai bine.

Scorul prezice cât de grav se termină un accident, nu dacă el are loc. Sunt asocieri, nu cauze. Datele înclină spre Germania, iar estimările de trafic ale modelului nu se potrivesc mereu cu numărătorile oficiale. Analiza e [publicată împreună cu metoda](https://defensivepedal.tech/ro/methodology).

Scorul nu a fost verificat pe date despre accidente în altă parte, inclusiv în România, unde a avut loc testul de rutare, și în Regatul Unit.

## Cât costă în distanță un traseu cu risc mai mic?

Puțin. Traseele noastre sunt în medie cu aproximativ 5% mai lungi decât cel mai scurt drum: în jur de 250 de metri la un drum de 5 km, adică aproximativ un minut la 15 km/h. E o medie, iar drumul tău poate ieși altfel.

## Cum poți verifica singur?

Deschide harta publică de risc a orașului tău, dacă e unul dintre cele 13: Amsterdam, Bari, Berlin, Brașov, București, Budapesta, Hamburg, Madrid, Milano, München, Paris, Riga sau Stockholm. Sunt gratuite, în browser, la [map.defensivepedal.com](https://map.defensivepedal.com/), de exemplu /paris/ sau /bucuresti/. Dă clic pe o stradă pe care o cunoști și vezi dacă evaluarea se potrivește cu ce știi. Dacă nu, spune-ne.

Apoi plănuiește un drum pe care îl faci des în două aplicații și uită-te unde se despart traseele. Pagina noastră despre [unde găsești o aplicație de rutare pentru bicicletă](https://defensivepedal.tech/ro/apps/unde-gasesc-aplicatie-rutare-bicicleta/) arată opțiunile.

## Ce nu îți spune această pagină

- Noi facem Defensive Pedal, deci citește pagina ca pe părerea celui care a făcut aplicația.

- Testul de rutare a fost făcut doar în orașe din România și doar față de indicațiile pentru bicicletă din Google Maps. Nu avem rezultate pentru alte țări sau pentru alte aplicații.

- Testul compară riscul modelat. Nu numără ce li s-a întâmplat celor care au mers pe acele trasee.

- Scorul nostru de risc prezice cât de grav se termină un accident, nu dacă el are loc. Verificarea noastră pe date despre accidente a confirmat legătura scorului cu rănirile grave de-a lungul străzilor și nu a putut-o confirma la intersecții.

- Sunt asocieri, nu cauze. Nimic nu arată deocamdată că schimbarea traseului schimbă ce i se întâmplă unui anumit biciclist.

- Cercetarea din afară face plauzibilă fiecare familie de factori. Nu arată că scorul nostru funcționează.

- Casca, luminile și regulile de circulație rămân în afara paginii: regulile diferă de la o țară la alta și nu avem date proprii despre ele.

## Întrebări frecvente

**Dă Defensive Pedal trasee cu risc mai mic decât orice aplicație de hărți?** Nu știm. L-am testat doar față de indicațiile pentru bicicletă din Google Maps, în orașe din România, pe risc modelat.

**Ignoră Google Maps benzile pentru biciclete?** Google spune că nu. În 2020 a scris că traseele sale țin cont de benzile pentru biciclete și de străzile mai puțin prietenoase cu bicicliștii, cum ar fi tunelurile, scările și suprafețele proaste. Nu a publicat cum cântărește traficul.

**Văd ponderile factorilor sau scorul unei străzi?** Nu. Aplicația arată trei niveluri, risc mai mic, obișnuit și ridicat, și explică de ce un traseu are risc mai mic. [Pagina despre metodologie](https://defensivepedal.tech/ro/methodology) enumeră familiile de factori.

**Înseamnă „risc mai mic” că nu există risc?** Nu, și nimeni nu poate promite asta. În verificarea noastră pe date despre accidente, rănirile grave pe călătorie au fost de aproximativ două ori mai rare pe drumurile cel mai bine evaluate decât pe cele mai prost evaluate. E o diferență de grad.

**Se schimbă evaluarea la ora de vârf?** Nu. Modelul de trafic nu ține cont de ora din zi, așa că o stradă are aceeași evaluare la orice oră.

Defensive Pedal plănuiește trasee cu bicicleta care ocolesc străzile cu risc ridicat. Gratuit pe [iPhone și Android](https://smartlinkg.vercel.app/get).

## Întrebări înrudite

- [E bun Google Maps pentru trasee cu bicicleta?](https://defensivepedal.tech/ro/apps/google-maps-pentru-bicicleta/)

- [Unde găsesc azi o aplicație de rutare pentru bicicletă?](https://defensivepedal.tech/ro/apps/unde-gasesc-aplicatie-rutare-bicicleta/)

- [Cum evaluează Defensive Pedal riscul străzilor](https://defensivepedal.tech/ro/methodology)

## Surse

- Testul de rutare Defensive Pedal: 10.149 de trasee între puncte aleatorii din orașe din România (defensivepedal.tech)

- Rotariu V. (2026), Severity Without Frequency: A Multi-Country Validation of a Cycling Routing Risk Score, Zenodo, DOI [10.5281/zenodo.23051502](https://doi.org/10.5281/zenodo.23051502)

- Cum evaluează Defensive Pedal riscul străzilor, defensivepedal.tech/ro/methodology

- Descrierea aplicației Defensive Pedal și metodologia, defensivepedal.tech (verificat la 7 decembrie 2026)

- Hărțile publice de risc Defensive Pedal, map.defensivepedal.com

- „It's time to bike”, blogul Google Maps, martie 2010, httpits-time-to-bike.html

- „Ride easy with new biking features in Google Maps”, Google, The Keyword, 20 iulie 2020, http

- „Get directions & show routes in Google Maps” și „Use layers to find places, traffic, terrain, biking & transit”, Ajutor Google Maps, verificat la 7 decembrie 2026, http144339

- Fișa informativă „Road traffic injuries”, Organizația Mondială a Sănătății, 2026, httproad-traffic-injuries

- Mekuria M.C., Furth P.G., Nixon H., Low-Stress Bicycling and Network Connectivity, Mineta Transportation Institute, 2012, http1005-low-stress-bicycling-network-connectivity.pdf

- Improving the safety of cycling in Europe, PIN Flash Report 50, European Transport Safety Council, aprilie 2026, httpPINFLASH_50_FINAL.pdf

- „London freight should apply for a Direct Vision Standard safety permit as enforcement begins”, Transport for London, 19 ianuarie 2021, httplondon-freight-should-apply-for-a-direct-vision-standard-safety-permit-as-enforcement-begins

- Teschke K. et al., „Route infrastructure and the risk of injuries to bicyclists: a case-crossover study”, American Journal of Public Health 102(12), 2012, DOI [10.2105/AJPH.2012.300762](https://doi.org/10.2105/AJPH.2012.300762)

- Lusk A.C. et al., „Risk of injury for bicycling on cycle tracks versus in the street”, Injury Prevention 17(2), 2011, DOI [10.1136/ip.2010.028696](https://doi.org/10.1136/ip.2010.028696)

- Facts and Figures: Cyclists, Observatorul European pentru Siguranța Rutieră, Comisia Europeană, 2025 (date din 2023), httpb1bce0bf-0761-4083-ac84-206b7ee82362_en?filename=ff_cyclists_20251216.pdf

- „About” și „Copyright and License”, openstreetmap.org, Fundația OpenStreetMap, verificat la 7 decembrie 2026, httpcopyright

- Site-ul fiecărei aplicații: komoot.com, osmand.net (verificat la 6 decembrie 2026)

© 2026 Antifragil SRL · [Acasă](https://defensivepedal.tech/ro/) · [Pedalability Index](https://defensivepedal.tech/pedalability-index/) · [Ghiduri](https://defensivepedal.tech/ro/guides/) · [Aplicații](https://defensivepedal.tech/ro/apps/) · [Metodologie](https://defensivepedal.tech/ro/methodology) · [Despre noi](https://defensivepedal.tech/about) · [Confidențialitate](https://defensivepedal.tech/ro/privacy) · [Termeni](https://defensivepedal.tech/ro/terms) · [Noutăți (RSS)](https://defensivepedal.tech/feed.xml) · [Deutsch](https://defensivepedal.tech/de/apps/defensive-pedal-risikofaktoren-vs-google-maps/) · [English](https://defensivepedal.tech/apps/defensive-pedal-risk-factors-vs-google-maps/) · [Español](https://defensivepedal.tech/es/apps/defensive-pedal-factores-de-riesgo-vs-google-maps/) · [Français](https://defensivepedal.tech/fr/apps/defensive-pedal-facteurs-de-risque-vs-google-maps/)

Source: https://defensivepedal.tech/ro/apps/defensive-pedal-factori-de-risc-vs-google-maps/

```json
{"@context":"https://schema.org","@graph":[{"@type":"Organization","@id":"https://defensivepedal.tech/#organization","name":"Defensive Pedal","legalName":"Antifragil SRL","url":"https://defensivepedal.tech/","logo":"https://defensivepedal.tech/app_icon_23Apr26_v1.png","founder":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"sameAs":["https://www.linkedin.com/company/defensive-pedal/","https://www.instagram.com/defensive.pedal/","https://www.facebook.com/defensive.pedal/","https://play.google.com/store/apps/details?id=com.defensivepedal.mobile","https://apps.apple.com/ro/app/defensive-pedal/id6778694757"]},{"@type":"Article","@id":"https://defensivepedal.tech/ro/apps/defensive-pedal-factori-de-risc-vs-google-maps/#article","headline":"Cum se compară cei peste 100 de factori de risc ai Defensive Pedal cu indicațiile pentru bicicletă din Google Maps","description":"Defensive Pedal, aplicația noastră, evaluează fiecare stradă după riscul pentru bicicliști cu peste 100 de factori. În 10.149 de trasee din orașe românești, traseele ei au avut risc modelat mai mic decât indicațiile pentru bicicletă din Google Maps la 99 din 100, de 2,1 ori mai mic în medie. O singură țară, risc modelat, nu răniri.","inLanguage":"ro","mainEntityOfPage":"https://defensivepedal.tech/ro/apps/defensive-pedal-factori-de-risc-vs-google-maps/","author":{"@type":"Person","@id":"https://defensivepedal.tech/#founder","name":"Victor Rotariu","sameAs":["https://www.linkedin.com/in/victorrotariu/","https://github.com/victorwho"]},"publisher":{"@id":"https://defensivepedal.tech/#organization"},"datePublished":"2026-12-07","dateModified":"2026-12-07"},{"@type":"FAQPage","@id":"https://defensivepedal.tech/ro/apps/defensive-pedal-factori-de-risc-vs-google-maps/#faq","mainEntity":[{"@type":"Question","name":"Cum se compară cei peste 100 de factori de risc ai Defensive Pedal cu indicațiile pentru bicicletă din Google Maps","acceptedAnswer":{"@type":"Answer","text":"Defensive Pedal, aplicația noastră, evaluează fiecare stradă după riscul pentru bicicliști cu peste 100 de factori. În 10.149 de trasee din orașe românești, traseele ei au avut risc modelat mai mic decât indicațiile pentru bicicletă din Google Maps la 99 din 100, de 2,1 ori mai mic în medie. O singură țară, risc modelat, nu răniri."}},{"@type":"Question","name":"Pentru ce alege o aplicație de hărți un traseu cu bicicleta?","acceptedAnswer":{"@type":"Answer","text":"Fiecare aplicație e făcută pentru o anumită treabă, iar traseul o urmează. Google Maps e făcut să găsească cel mai rapid traseu cu bicicleta. Komoot e făcut să transforme o tură, o drumeție sau o alergare într-o ieșire, cu recomandări din comunitate și un planificator de trasee. OsmAnd e făcut pentru hărți și navigație offline. Google și-a descris de câteva ori, cu propriile cuvinte, indicațiile pentru bicicletă. La lansarea lor, ca versiune beta în SUA, Google scria că algoritmul său e ponderat să prefere puternic pistele pentru biciclete și că prioritizează străzile cu benzi pentru biciclete (blogul Google Maps, 2010). În 2020 a spus că folosește învățare automată, imagini, date de la autorități și contribuții din comunitate și că ține cont de diverse forme de benzi pentru biciclete și de străzile din apropiere mai puțin prietenoase cu bicicliștii, cum ar fi tunelurile, scările și suprafețele proaste (Google, The Keyword, 2020). Paginile de ajutor actuale ale Google explică cum obții indicații pentru bicicletă și ce înseamnă culorile stratului pentru biciclete. Nu spun cum sunt alese traseele azi, iar Google nu a publicat cum cântărește traficul. Putem compara traseele pe care le produc cele două aplicații, nu felul în care funcționează pe dinăuntru motorul de rutare Google."}},{"@type":"Question","name":"Ce e o evaluare a riscului?","acceptedAnswer":{"@type":"Answer","text":"Un număr pentru fiecare porțiune de stradă, care spune cât de riscantă e pentru cineva pe bicicletă în comparație cu alte străzi. Îl calculăm la fel peste tot, așa că o stradă din Lyon și una din București stau pe aceeași scară. Aplicația îl arată pe trei niveluri: risc mai mic, obișnuit și ridicat. Rețeaua de străzi vine din OpenStreetMap, o hartă făcută de cartografi voluntari și publicată ca date deschise, sub licența ODbL, de Fundația OpenStreetMap. Peste ea adăugăm propriul nostru model al traficului auto de pe fiecare stradă, un model care estimează marcajele vopsite care lipsesc de pe hartă, date de altitudine și pericolele raportate de bicicliști. Cât de detaliată e o evaluare depinde de datele OpenStreetMap din zonă, care se îmbunătățesc pe măsură ce bicicliștii raportează pericole."}},{"@type":"Question","name":"Ce factori intră în evaluare și de ce?","acceptedAnswer":{"@type":"Answer","text":"Cei peste 100 de factori se împart în șapte familii. Pentru fiecare, mai jos: ce cuprinde, în ce direcție împinge evaluarea și ce cercetare din afară o face plauzibilă. Acea cercetare nu e o dovadă că scorul nostru funcționează; dovada e propria noastră verificare pe date despre accidente, mai jos."}},{"@type":"Question","name":"Ce a confirmat verificarea pe date despre accidente și ce nu?","acceptedAnswer":{"@type":"Answer","text":"Când am verificat scorul pe date despre accidente, unele legături s-au confirmat, iar altele nu au putut fi confirmate. Primul: intersecțiile. De-a lungul străzilor, verificarea a confirmat legătura scorului cu rănirile grave. La intersecții nu a putut-o confirma, în 1.320 de locuri. E o limită a ceea ce putea detecta verificarea, nu un semn că intersecțiile nu contează: tipul intersecției face parte din fiecare evaluare. Nu spunem că aplicația face intersecțiile mai ușoare sau că le ocolește. Al doilea: panta și suprafața drumului. În model, pantele abrupte și suprafețele proaste cresc evaluarea. Verificarea pe date despre accidente nu a găsit o legătură măsurabilă între vreuna dintre ele și răniri, așa că nu le prezentăm ca confirmate. Studiul canadian de mai sus a găsit pantele la vale asociate cu mai multe răniri. Verificarea noastră nu a găsit o legătură pentru pantă. Le raportăm pe amândouă și nu tranșăm aici."}},{"@type":"Question","name":"Cum devine o evaluare un traseu?","acceptedAnswer":{"@type":"Answer","text":"Motorul de rutare adună evaluările de pe fiecare drum posibil între punctul de plecare și destinație și îl alege pe cel cu totalul cel mai mic. Tu alegi cât de prudent e traseul: cât de mult ocolești pentru o stradă mai liniștită, de la traseul cu cel mai mic risc la un echilibru cu viteza. Poți schimba setarea oricând. Îi spui aplicației o singură dată dacă mergi cu bicicleta electrică, dacă vrei să eviți dealurile sau dacă vrei traseul direct, iar fiecare traseu ține cont de asta. Alegerea traseului direct reduce ponderea pe care traseul o dă riscului. Aplicația explică de ce un traseu are risc mai mic. Bicicliștii pot raporta un pericol, de exemplu o groapă, cu o atingere, iar ceilalți îl văd. Aplicația arată alerte de pericol în timpul turei și poate schimba traseul pe drum."}},{"@type":"Question","name":"Cum a fost verificat scorul pe date despre accidente și unde nu?","acceptedAnswer":{"@type":"Answer","text":"Separat de testul de rutare, am comparat scorul cu date oficiale despre accidente din cinci țări europene: Germania, Elveția, Belgia, Franța și Spania. Pe drumurile pe care scorul nostru le evaluează cel mai prost, bicicliștii au fost răniți grav de aproximativ două ori mai des pe călătorie decât pe drumurile pe care le evaluează cel mai bine. Scorul prezice cât de grav se termină un accident, nu dacă el are loc. Sunt asocieri, nu cauze. Datele înclină spre Germania, iar estimările de trafic ale modelului nu se potrivesc mereu cu numărătorile oficiale. Analiza e publicată împreună cu metoda. Scorul nu a fost verificat pe date despre accidente în altă parte, inclusiv în România, unde a avut loc testul de rutare, și în Regatul Unit."}},{"@type":"Question","name":"Cât costă în distanță un traseu cu risc mai mic?","acceptedAnswer":{"@type":"Answer","text":"Puțin. Traseele noastre sunt în medie cu aproximativ 5% mai lungi decât cel mai scurt drum: în jur de 250 de metri la un drum de 5 km, adică aproximativ un minut la 15 km/h. E o medie, iar drumul tău poate ieși altfel."}},{"@type":"Question","name":"Cum poți verifica singur?","acceptedAnswer":{"@type":"Answer","text":"Deschide harta publică de risc a orașului tău, dacă e unul dintre cele 13: Amsterdam, Bari, Berlin, Brașov, București, Budapesta, Hamburg, Madrid, Milano, München, Paris, Riga sau Stockholm. Sunt gratuite, în browser, la map.defensivepedal.com, de exemplu /paris/ sau /bucuresti/. Dă clic pe o stradă pe care o cunoști și vezi dacă evaluarea se potrivește cu ce știi. Dacă nu, spune-ne. Apoi plănuiește un drum pe care îl faci des în două aplicații și uită-te unde se despart traseele. Pagina noastră despre unde găsești o aplicație de rutare pentru bicicletă arată opțiunile."}}]},{"@type":"BreadcrumbList","@id":"https://defensivepedal.tech/ro/apps/defensive-pedal-factori-de-risc-vs-google-maps/#breadcrumbs","itemListElement":[{"@type":"ListItem","position":1,"name":"Acasă","item":"https://defensivepedal.tech/ro/"},{"@type":"ListItem","position":2,"name":"Aplicații","item":"https://defensivepedal.tech/ro/apps/"},{"@type":"ListItem","position":3,"name":"Cum se compară cei peste 100 de factori de risc ai Defensive Pedal cu indicațiile pentru bicicletă din Google Maps","item":"https://defensivepedal.tech/ro/apps/defensive-pedal-factori-de-risc-vs-google-maps/"}]}]}
```
