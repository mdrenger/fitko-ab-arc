---
sidebar_position: 4
---

# Föderale IT-Architekturrichtlinien

## 1 Management Summary
Die vorliegende Version dieses Dokuments enthält eine erste Fassung übergreifender strategischer Architekturrichtlinien. 
Es ist beabsichtigt bei der weiteren Fortschreibung die strategischen Architekturrichtlinien um weitere domänenspezifische Architekturrichtlinien zu ergänzen. 
Diese Architekturrichtlinien leiten sich aus trategischen föderalen Zielen und Gesetzen/Verordnungen ab. 
Sie sind für eine Vielzahl von föderalen Szenarien einsetzbar, auch wenn sie voraussichtlich zunächst bei der Umsetzung des Onlinezugangsgesetzes und der Registermodernisierung genutzt werden. 
Die vorliegende Version der Architekturrichtlinien kann ab sofort für ausgewählte Infrastrukturprojekte und -anträge verprobt werden.

Das Architekturboard überprüft anhand der Architekturrichtlinie alle architekturrelevanten Entscheidungsvorlagen hinsichtlich der Einhaltung der beschlossenen Architekturrichtlinien. 
Hierfür müssen Infrastrukturanträge aus dem Konjunkturpaket entsprechende Beschreibungen umfassen und aufzeigen, wie die Projekte beabsichtigen, die strategischen Architekturrichtlinien zu berücksichtigen.
Evtl. Abweichungen zu diesen Architekturrichtlinien sind zu begründen und können maximal als Übergangslösungen vom föderalen Architekturboard akzeptiert werden.

Die Architekturrichtlinien können auf Antrag der Abteilungsleiterrunde/ des IT-Planungsrates angepasst und ergänzt werden. 
Das Architekturboard kann ebenfalls Änderungen an den Architekturrichtlinien vorschlagen und diese weiterentwickeln. 
Die Prüfung der Anträge wird innerhalb des Architekturboards erfolgen. 
Sobald die vorliegende Fassung über die notwendige Reife verfügt, werden die Architekturrichtlinien gemäß dem Dokument „Zusammenwirken im föderalen Architekturboard (Organisation)“ der AL-Runde zur Beschlussfassung vorgelegt.

## 2 Einleitung
Mit Beschluss der AL-Runde wurde zum 22.02.2021 das föderale IT-Architekturboard [^1] als neues Steuerungsgremium des IT-Planungsrats errichtet [^2]. 
Das Architekturboard setzt sich zum Ziel, die föderale Digitalisierungsinfrastruktur ganzheitlich und planvoll weiterzuentwickeln. 
Die in diesem Dokument aufgeführten Architekturrichtlinien sind ein wesentliches Instrument, diese Weiterentwicklung zu steuern.
Unter Architekturrichtlinien werden Leitlinien verstanden, die bei der Entwicklung und dem Betrieb der föderalen IT-Architektur Orientierung geben.

[^1]: In diesem Dokument wird der Begriff „Architekturboard“ verwendet.
[^2]: Siehe https://www.it-planungsrat.de/SharedDocs/Startseitenmeldungen/DE/Startseite_IT_Architekturboard.html

>**Begriffsbestimmung**  
*Architekturrichtlinien sind Entscheidungshelfer für den Entwurf und die Entwicklung von IT-Architekturen. 
Sie orientieren sich an Zielen, rechtlichen Vorgaben und Nutzen für die Verwaltung.
Sie bilden die Basis für einheitliche und nachvollziehbare Entscheidungsprozesse.*

Architekturrichtlinien helfen Architekturentscheidungen effizient zu treffen und wiederkehrende Grundsatzdiskussionen zu vermeiden. 
Somit werden Auswahlprozesse beschleunigt, Fehlentscheidungen reduziert und Beschlussergebnisse vereinheitlicht.

Das Architekturboard befasst sich mit der Gestaltung der föderalen IT-Architektur und nicht mit der internen IT-Architektur der Beteiligten (Bund, Länder und Kommunen). 
Dementsprechend wird sich das Architekturboard mit föderalen Architekturrichtlinien befassen. 
Das Dokument enthält im [Kapitel 3.1](#31-betrachtete-dimensionen) eine Konkretisierung, was unter dem Begriff „föderal relevant“ verstanden wird.

### 2.1 Zielgruppe

Das vorliegende Dokument richtet sich an folgende Personen:
-  Mitglieder des Architekturboards als Entscheidungshilfe bei der Gestaltung der föderalen IT-Architektur und bei der Bewertung von Vorschlägen und Anträgen, die an das Architekturboard gerichtet sind.
- Vom Architekturboard benannte Experten, die bei der Gestaltung der föderalen Architektur unterstützen.
- Antragssteller, die Mittel aus dem Konjunkturpaket beantragen, um die föderale Infrastruktur durch gemeinsame Dienste oder Interoperabilität zu verbessern. [^3]
- Personen (Bund, Land, Kommunen), die Anträge und Vorschläge unterschiedlicher Art an das Architekturboard richten.
- Projektleiter und Chefarchitekten, die föderale Infrastrukturprojekte verantworten und diese konform zu den IT-Architekturrichtlinien gestalten.
- Produktverantwortliche für Anwendungen des IT-Planungsrats, die beabsichtigen diese Anwendungen auf eine Konformität zu den Architekturrichtlinien zu ertüchtigen.

[^3]: Siehe [Entscheidung IT-Planungsrat 2020/39 – OZG-Umsetzung (Digitalisierung von Verwaltungsleistungen) Konjunkturpaket](https://www.it-planungsrat.de/beschluss/beschluss-2020-39)

### 2.2 Vorgehen
Die vorliegende Version des Dokuments wurde durch eine Arbeitsgruppe des föderalen Architekturboards erarbeitet. 
Sie basiert auf bestehenden Architekturrichtlinien des Bundes und der Länder, z. B. der Architekturrichtlinie des Bundes und der „Referenzarchitektur zur Umsetzung des OZG“ der ALD (Arbeitsgemeinschaft, Leiter der Datenzentralen).

### 2.3 Aufbau des Dokuments
Die Architekturrichtlinien liegen mit der aktuellen Fassung in einer ersten Version vor. 
Es ist beabsichtigt die Architekturrichtlinien laufend, kooperativ und bedarfsorientiert anzupassen, siehe dazu [Kapitel 7](#7-anpassung-und-weiterentwicklung-der-architekturrichtlinien).

Die Inhalte des vorliegenden Dokuments sind wie folgt gegliedert:
- [Kapitel 3](#3-umfang-und-rahmenbedingungen) beschreibt den Umfang (Geltungsbereich) der Architekturrichtlinien aus unterschiedlichen Perspektiven und legt wesentliche Rahmenbedingungen für deren Verwendung fest.
- Kapitel 4 enthält ein Metamodell zur Strukturierung der Architekturrichtlinien, eine Vorlage für deren Dokumentation sowie eine Klassifizierung unterschiedlicher Verbindlichkeitsgrade.
- Kapitel 5 enthält eine Auflistung der übergreifenden, strategischen Architekturrichtlinien
- Kapitel 6 beschreibt, wie die Architekturrichtlinien in der operativen Arbeit im Architekturboard von IT-Architekten und Projektleitern angewendet werden können.
- Kapitel 7 schließlich beschreibt, wie die vorliegenden Architekturrichtlinien fortgeschrieben und wie Anträge für Anpassungen der Architekturrichtlinien gestellt werden können.

## 3 Umfang und Rahmenbedingungen
Dieses Dokument beschreibt in einer ersten Fassung strategische Architekturrichtlinien. 
Sie basieren auf der Zielsetzung, alle Verwaltungsleistungen bis 31.12.2022 Bürger:innen und der Wirtschaft auch digital anzubieten.
Das föderale IT-Architekturboard achtet auf die Einhaltung dieser Richtlinien. 
Die Zusammenarbeit des Architekturboards mit Gremien und föderalen Infrastrukturprojekten zeigt [Abbildung 1](#abbildung-1):

<a name="abbildung-1"></a>![Die Organisation des föderalen Architekturboards](/images/foederale-it-architekturrichtlinien/01-foederales-it-architekturboard.png)

Das Architekturboard ist mit umfassenden Kompetenzen versehen. Aufgaben und Organisation des Architekturboards sind ausführlich im Dokument „Zusammenwirken im föderalenArchitekturboard (Organisation)“ [^4] beschrieben.

[^4]: Siehe Ablage Architekturboard Ordner 01_Organisation/01_Organisationsdokument

Der IT-Planungsrat legt für einen definierten Zeitraum Ziele fest. 
Diese Ziele beziehen sich auf die Digitalisierung der öffentlichen Verwaltung auf föderaler Ebene. 
Zur Erreichung dieser Ziele wird eine strategische Vorgehensweise festgelegt. 
Diese Strategie wird von der Runde der Abteilungsleiter verfolgt. 
Entsprechend den Vorgaben der Strategie entscheidet die Abteilungsleiterrunde über Projekte, Produkte und über neue Standardisierungsvorhaben.

Das Architekturboard richtet die strategischen Architekturrichtlinien an den Ziel- und strategischen Vorgaben aus. 
Es unterstützt den IT-Planungsrat bzw. die Runde der Abteilungsleiter bei Architekturentscheidungen, gibt Empfehlungen ab, begleitet Projekte und berät das Produktmanagement zu Weiterentwicklungen bestehender Produkte. 
Das Architekturboard sorgt für die Einhaltung der Architekturrichtlinien und ist insofern als ein strategisches Instrument anzusehen, welches wesentlich zur Erreichung der festgelegten Ziele beiträgt.

Das bei der FITKO eingerichtete Portfolio-Board führt das strategische Controlling aus. 
Hierzu werden die Daten aus den Bereichen Standards, Projekte und Produkte erhoben, ausgewertet und der Abteilungsleiterrunde/ dem IT-Planungsrat zur Verfügung gestellt.

### 3.1 Betrachtete Dimensionen
Der Zielkorridor für die Anwendung der föderalen Architekturrichtlinien ergibt sich aus der additiven Betrachtung der folgenden Dimensionen, siehe [Abbildung 2](#abbildung-2).

<a name="abbildung-2"></a>![Dimensionen mit Einfluss auf die föderalen Architekturrichtlinien](/images/foederale-it-architekturrichtlinien/02-dimensionen-far.png)

#### Strategische Ziele:
- S1 Digitale Souveränität: Der IT-Planungsrat hat am 17. März 2021 die „Strategie zur Stärkung der Digitalen Souveränität für die IT der öffentlichen Verwaltung“ beschlossen ([Beschluss 2021/09](https://www.it-planungsrat.de/beschluss/beschluss-2021-09)). 
Digitale Souveränität wird hier definiert als „die Fähigkeiten und Möglichkeiten von Individuen und Institutionen, ihre Rolle(n) in der digitalen Welt selbstständig, selbstbestimmt und sicher ausüben zu können“. 
Dabei werden drei strategische Ziele verfolgt:
  - Wechselmöglichkeit: Die Öffentliche Verwaltung hat die Möglichkeit einer freien Wahl bzw. eines flexiblen Wechsels zwischen IT-Lösungen, IT-Komponenten und Anbietern
  - Gestaltungsmöglichkeit: Die Öffentliche Verwaltung hat die Fähigkeit ihre IT (mit-)gestalten zu können und 
  - Einfluss auf Anbieter: Die Öffentliche Verwaltung kann ihre Anforderungen und Bedarfe (z. B. hinsichtlich Produkteigenschaften, Verhandlung und Vertragsgestaltung) gegenüber Technologieanbietern artikulieren und durchsetzen.
- S2: Green-IT: Der IT-Planungsrat hat eine Koordinationsgruppe Green-IT eingerichtet, mit dem Ziel eine Green-IT-Strategie zu erarbeiten. 
Über die KG Green-IT sollen entsprechend bundesweite Mindestanforderungen an einen nachhaltigen und ressourcenschonenden IT-Einsatz definiert werden ([Beschluss IT-PLR 2021/11](https://www.it-planungsrat.de/beschluss/beschluss-2021-11)).
- S3: Digitale Verwaltung: Die Digitalisierung der Verwaltungsleistungen folgt grundsätzlich den im Eckpunktepapier des Konjunkturprogramms formulierten sechs Grundprinzipien „Relevanz“, „Nutzerfreundlichkeit“, „Geschwindigkeit“, „Einer für Alle/Wirtschaftlichkeit“, „Innovation und nachhaltige technische Qualität“, „Offene Standards und Open Source“, siehe Beschluss [IT-PLR 2020/39](https://www.it-planungsrat.de/beschluss/beschluss-2020-39).
- S4: Verwaltung als Plattform: Ziel ist es, eine funktionierende föderale Plattform (Infrastruktur) für die flächendeckende Digitalisierung zu schaffen. 
Diese Plattform(en) stellen Services zur Verfügung, die Bund und Länder nutzen können. 
Dabei steht die Verbindung bestehender Systeme und Plattformen in Bund und Ländern im Vordergrund. 
Dieses Zusammenspiel wird auf der Grundlage von Interoperabilität sichergestellt. 
Das European Interoperability Framework betrachtet Interoperabilität auf rechtlicher, organisatorischer, semantischer und technischer Ebene. 
Um eine funktionierende Interoperabilität aller Plattformen zu ermöglichen, müssen alle Ebenen berücksichtigt werden. 
Auf Grundlage der föderalen Plattform sollen Verwaltungsleistungen (Online-Dienste) nach dem „Einer für Alle Paradigma“ zentral entwickelt und betrieben werden können und zur direkten Nachnutzung bereitgestellt werden. 
Es soll die Möglichkeit für externe Akteure (Wirtschaft) bieten, Zusatzleistungen anzubieten, ohne dabei die digitale Souveränität Deutschlands zu gefährden. 
- S5: Open Data fördern: Daten sind der Rohstoff der Digitalisierung. 
Open Data liegt die Idee zugrunde, dass die Erhebung dieser Daten durch öffentliche Stellen im Auftrag der Bürger erfolgt und somit der Zugang und die Nutzung diesen frei stehen. 
Darin ist auch ein Gewinn an Transparenz von staatlichem Handeln zu sehen. 
Das E-Government Gesetz des Bundes und die E-Government Gesetze bzw. Transparenzgesetze vieler Länder legen fest, dass Behörden Daten zum Abruf über öffentliche Netze bereitzustellen haben, sofern diese nicht geschützt werden müssen. 
Für die Veröffentlichung der Daten wurde GovData als Anwendung des IT-Planungsrat eingeführt (siehe Beschluss IT-PLR [2014/20](https://www.it-planungsrat.de/beschluss/beschluss-2014-20) und [2021/18](https://www.it-planungsrat.de/beschluss/beschluss-2021-18)). 
Verantwortlich für das Portal ist die Geschäfts- und Koordinierungsstelle GovData mit Sitz in Hamburg.

#### Normative Vorgaben (Gesetze und Verordnungen):
Im Folgenden werden die wesentlichen normativen Vorgaben (Gesetze und Verordnungen) genannt. 
Aufgeführt werden Vorgaben mit unmittelbarem Bezug zur Digitalisierung der Verwaltung des Bundes und der Länder genannt. 
Weitere Gesetze ohne unmittelbaren Bezug, wie z. B. die Datengrundschutzverordnung (DGSVO) die für alle IT-Umsetzungsprojekte von Relevanz ist, werden aus Gründen der Übersichtlichkeit nicht aufgeführt. 
- R1: Onlinezugangsgesetz (OZG) - Das Gesetz zur Verbesserung des Onlinezugangs zu Verwaltungsleistungen (Onlinezugangsgesetz – OZG) verpflichtet Bund, Länder und Kommunen, bis Ende 2022 ihre Verwaltungsleistungen über Verwaltungsportale auch digital anzubieten.
- R2: Single Digital Gateway Verordnung (SDG) - Das Europäische Parlament und der Europäische Rat haben im Jahr 2018 beschlossen, mit dem Single Digital Gateway (SDG) ein einheitliches digitales Zugangstor zur Verwaltung in der EU zu schaffen.
- R3: Registermodernisierungsgesetz - Das Registermodernisierungsgesetz umfasst die Einführung und Verwendung einer Identifikationsnummer in der öffentlichen Verwaltung und zur Änderung weiterer Gesetze. 
Mit dem Registermodernisierungsgesetz kann das "Once-Only"-Prinzip verwirklicht werden. 
Bereits in Registern gespeicherte Angaben und Nachweise müssen dann nicht erneut vorgelegt werden. 
Zudem wird die Qualität der Registerdaten nachhaltig gesteigert.
- R4: E-Government-Gesetze: Bund und Länder haben E-Government-Gesetze verabschiedet. 
Die Inhalte der E-Government-Gesetze variieren je Bundesland. 
Grundsätzliches Ziel ist es, einen einfachen digitalen Zugang zur öffentlichen Verwaltung zu schaffen sowie interne Verwaltungsabläufe zu digitalisieren.
- R5: Verwaltungsverfahrensgesetze: Die Verwaltungsverfahrensgesetze des Bundes und der Länder regeln alles, was die Verwaltung tut und wie sie es tun darf. 
Es enthält allgemeine Verfahrensgrundsätze, die für alle Behörden gelten. 
Hierunter fallen z. B. die Tätigkeiten einer Behörde, die erforderlich sind, um einen Verwaltungsakt [^5] zu erlassen.

[^5]: Siehe z. B. https://www.bmi.bund.de/SharedDocs/glossareintraege/DE/v/verwaltungsakt.html

#### Fachübergreifende Dienste:
Für eine Festlegung des Umfangs der föderalen IT ist es sinnvoll die IT entsprechend des länderübergreifenden Wiederverwendungspotenzials aufzuteilen. 
Für diesen Zweck wird der Begriff Dienst verwendet. 
Unter Dienst wird eine logische Einheit verstanden, die einen definierten Umfang an funktionalen Anforderungen erfüllt. 
Mit Hilfe des Dienstebegriffs kann die föderale IT beschrieben werden, ohne konkret auf die spezifischen IT-Lösungen von Bund und Ländern einzugehen. 
So gibt es z. B. deutschlandweit mehrere IT-Lösungen, die den Dienst „Nutzerkonto“ realisieren. 
Die nachfolgende Aufteilung ist angelehnt an das das IT-Rahmenkonzept Bund [^6]:

[^6]: Diese Definitionen sind angelehnt an das IT-Rahmenkonzept Bund, siehe 
https://www.cio.bund.de/SharedDocs/Publikationen/DE/Architekturen-und-Standards/rahmenarchitektur_itsteuerung_bund_grundlagen_download.pdf?__blob=publicationFile

- Fu1: Fachdienste unterstützen eine ressortspezifische Fachlichkeit. Fachdienste können nicht ressortübergreifend wiederverwendet werden.
-  Fu2: Querschnittsdienste unterstützen eine ressortübergreifende Fachlichkeit. Beispiele: E-Rechnung und Beschaffungsplattformen. 
Eine ressortübergreifende Wiederverwendung ist möglich. 
- Fu3: Basisdienste bieten Funktionen an, die übergreifend und unabhängig vom spezifischen fachlichen Kontext eingesetzt werden können. 
Obwohl die Basisdienstfunktionalität nach fachlichen Gesichtspunkten konfiguriert werden kann, wird die Lösung ohne spezifische fachliche (ressortspezifische) Kenntnisse betrieben und weiterentwickelt. 
Beispiele: Kollaborationswerkzeuge und E-Mail-Server. 
Das Wiederverwendungspotential ist höher als bei Querschnittsdiensten, da die Basisdienste nicht nur einen spezifischen fachlichen Prozess unterstützen können. 
- Fu4: Infrastrukturdienste bieten Funktionen an, die als Fundament für Entwicklung und Betrieb von Anwendungen und den Datenaustausch dienen. 
Beispiele: Server-, Netzinfrastrukturen, Betriebssysteme und Applikationsserver. 
Das Wiederverwendungspotenzial ist höher als bei Basisdiensten, da sie eine Unterstützung für beliebig viele Funktionen anbieten. 
So kann z. B. der gleiche Applikationsserver für Kollaborationswerkzeuge und E-Mail verwendet werden. 

Der primäre Fokus liegt auf den Querschnittsdiensten, Basisdiensten und Infrastrukturdiensten, da hier das Wiederverwendungspotenzial am höchsten ist. 
Fachdienste werden nur teilweise behandelt. 
Für Fachdienste liegt der Fokus auf der verwendeten Plattform und auf generischen Vorgaben. 
Die realisierte Fachlichkeit wird nicht betrachtet, wie etwa die Gestaltung einzelner Online-Dienste. 
Plattformen für Fachdienste sollten ressortübergreifende Querschnittsdienste, Basisdienste und Infrastrukturdienste wiederverwenden und keine konkurrierenden IT-Lösungen einsetzen, wie z. B. ressortspezifische Nutzerkonten.

#### Föderal relevant:
Der Umfang des föderalen Architekturboard ist auf föderal relevante Dienste begrenzt. Diese sind:
- Fö1: Zentrale Dienste, die länderübergreifend eingesetzt werden. Beispiele: Portalverbund Online-Gateway, einheitliches Unternehmenskonto und NdB-Verbindungsnetz
- Fö2: Interoperabilitätskonzepte und -lösungen zur Verknüpfung von regionalen Diensten. 
Die Festlegungen zur Interoperabilität können Prozesse, Semantik und Technologien
umfassen, vgl. das European Interoperability Framework (EIF)[^7].
Beispiele: Standardisierte Schnittstellen zu E-Payment-Diensten und zentrales Verzeichnis mit Information über regionale E-Payment-Dienste.

[^7]: European Interoperability Framework, siehe https://ec.europa.eu/isa2/eif_de

### 3.2 Ganzheitliche Architekturbetrachtung
Für die Gestaltung der föderalen IT-Architektur in Deutschland ist eine ganzheitliche Betrachtung notwendig. 
Die folgenden Architekturdomänen orientieren sich am Architekturframework TOGAF[^8], siehe auch [Abbildung 3](#abbildung-3). 
Alle Architekturdomänen müssen bei einer Architekturgestaltung
berücksichtigt werden:
- Geschäftsarchitektur, d. h. fachliche Prozesse, Akteure und Organisationseinheiten
- Informationssystemarchitektur, d. h. Anwendungen und Daten von Informationssystemen
- Technische Architektur, d. h. die unterstützende technische Infrastruktur

<a name="abbildung-3"></a>![Architekturdomänen am Beispiel des TOGAF Content-Framework Metamodell](/images/foederale-it-architekturrichtlinien/03-togaf.png)

[^8]: Siehe https://www.opengroup.org/togaf

### 3.3 Abgrenzung
Das vorliegende Dokument umfasst eine Beschreibung der Architekturrichtlinien. 
Deren konkrete Verwendung wird separat im Rahmen des noch zu erstellenden Dokumentes “Dokumentation von Prozessen zur Gestaltung der Architektur” beschrieben.

## 4 Struktur der Architekturrichtlinien
Die Strukturierung der Architekturrichtlinien orientiert sich an den Architekturrichtlinien Bund und ist in [Abbildung 4](#abbildung-4) aufgeführt.

<a name="abbildung-4"></a>![Struktur der Architekturrichtlinien](/images/foederale-it-architekturrichtlinien/04-struktur-ar.png)

Abgeleitet aus den strategischen Zielen und normativen Vorgaben werden übergreifende strategische Architekturrichtlinien festgehalten. 
Diese dienen wiederum als Ausgangspunkt für eine Ableitung von spezifischen Architekturrichtlinien, rechts in der [Abbildung 4](#abbildung-4). 
Diese spezifischen Architekturrichtlinien beziehen sich auf föderal relevante und fachübergreifende Aspekte und umfassen folgende Domänen:

1. Dienste: Hier werden Architekturrichtlinien festgehalten, die sich auf einzelne Dienste beziehen. 
Ein Dienst ist eine logische Einheit, die einen definierten Umfang an funktionalen Anforderungen erfüllt. 
Betrachtet werden Infrastrukturdienste, Basisdienste und Querschnittsdienste und nicht Fachdienste, siehe auch [Kapitel 3](#3-umfang-und-rahmenbedingungen).
2. Information: Hier werden Architekturrichtlinien aufgeführt, die sich auf die Semantik derInformationsobjekte, z. B. im Umfeld Nachrichtenaustausch zwischen Systemen beziehen. 
3. Technik: Architekturrichtlinien umfassen technische Vorgaben, z. B. hinsichtlich der Nutzung spezifischer technischer Standards wie z. B. technische Protokolle. 
4. Informationssicherheit, Datenschutz und Geheimschutz: Wegen der hohen Relevanz für die öffentlichen Verwaltungen werden diese Architekturrichtlinien als eigene Domäne 
festgehalten.

In der vorliegenden Version werden die **strategischen Architekturrichtlinien** behandelt. 
Diese sind bei der Konkretisierung der weiteren Domänen zu beachten und einzuhalten. 
Sie stellen den strategischen Rahmen der Architekturentwicklung dar. 
Die Einhaltung dieser Vorgaben dient unmittelbar der Erreichung der vereinbarten Ziele zur Digitalisierung der Verwaltung. 
Die strategischen Architekturvorgaben können sich aufgrund neuer Zielsetzungen ändern, sind also nicht als unveränderbar anzusehen.

Die spezifischen Architekturrichtlinien werden in der vorliegenden Version dieses Dokuments nicht weiter spezifiziert, sondern sind für weitere Ausbaustufen der Architekturrichtlinie vorgesehen.

#### Vorlage zur Beschreibung der Architekturrichtlinien
Um die praktische Arbeit mit den Architekturrichtlinien zu erleichtern, wird jede Architektur im Folgenden durch einen eindeutigen Bezeichner, einen aussagekräftigen Titel sowie den Verbindlichkeitsgrad gekennzeichnet. 
Für eine einheitliche Darstellung und Lesbarkeit der in diesem Dokument beschriebenen Architekturrichtlinien wurde die folgende, aus dem TOGAF Framework adaptierte, Formatvorlage genutzt.

| Bezeichner: Titel der Architekturrichtlinie | Verbindlichkeitsgrad |
|---------------------------------------------|----------------------|
| Beschreibung                                | Kurze Beschreibung der Architekturrichtlinie.|
| Begründung                                  |Darstellung der geschäftlichen und technologischen Vorteile der Architekturrichtlinie.|
| Abhängigkeiten                              |Beschreibung der Beziehungen zu anderen Architekturrichtlinien und der Erläuterung, unter welchen Umständen einer konkurrierenden Architekturrichtlinie Priorität eingeräumt wird.|
| Implikationen                               |Beschreibung der geschäftlichen und technologischen Auswirkungen der Architekturrichtlinie auf die Behörden und Dienstleister (z. B. in Bezug auf IT-Systeme, Ressourcen, Kosten und Aktivitäten/ Aufgaben).                      |
| Beispiele für die Anwendung                 | Beispiele für die Anwendung der Architekturrichtlinie|
| Bezug zu Zielen und Gesetzen                |Verlinkung zu Zielen und Gesetzen aus der sich die Architekturrichtlinie ableitet.|

Zur Verringerung des Interpretationsspielraums und somit besseren Verständlichkeit für die Anwenderin und den Anwender des vorliegenden Dokuments wird zur Beschreibung der Architekturrichtlinie eine einheitliche Beschreibungssemantik verwendet. 
Diese orientiert sich an RFC 2119[^9] und sieht zur Beschreibung des Verbindlichkeitsgrads einer Architekturvorgabe grundsätzlich vier Abstufungen vor, die in der nachfolgenden Tabelle verdeutlicht werden. 
Allerdings wird auf die Option „SOLL“ verzichtet, da auch für „MUSS“-Anforderungen begründete Abweichungen und Ausnahmegenehmigungen zulässig sind.

[^9]: Weiterführende Informationen finden Sie unter https://tools.ietf.org/html/rfc2119;

## 7 Anpassung und Weiterentwicklung der Architekturrichtlinien
