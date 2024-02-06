---
sidebar_position: 3
---

# Modellierungskonventionen

## Architekturmodell
Referenzarchitekturen werden in erster Linie durch konzeptionelle Architekturmodelle (hier in erster Linie in der Modellierungssprache [Archimate](https://www.opengroup.org/archimate-forum/archimate-overview)) und textuelle Ausarbeitungen beschrieben.
Einige wiederkehrende Ausschnitte solcher Architekturmodelle (hier: *Ansichten* oder *Sichten*) werden in dieser Methodik explizit beschrieben.
Auf niedrigen Abstraktionsebenen und in konkreten Architekturmustern werden zudem ergänzende Prozessmodelle (z.B. in BPMN 2.0) und logische Datenmodelle (z.B. UML der ERM Klassendiagramme) genutzt.

Archimate ist ein offener und unabhängiger Standard für die Beschreibung, Visualisierung und Kommunikation von Architekturen.
Er bietet eine gemeinsame Sprache für die Kommunikation zwischen verschiedenen Stakeholdern, wie IT-Architekt:innen, Geschäftsanwender:innen, Fachexpert:innen und Führungskräften.
Aufgrund der gebotenen Vorteile wie Standardisierung, Visualisierung und Flexibilität hat Archimate eine weite Verbreitung im Architekturmanagement gefunden.
Der Aufbau von Archimate basiert auf fünf Ebenen, die die verschiedenen Aspekte einer Unternehmensarchitektur darstellen.

* Geschäftsebene (Business Layer): Die Geschäftsebene beschreibt die Geschäftsprozesse, die Organisationsstrukturen, die Rollen und die Beziehungen zwischen ihnen.
* Applikationsebene (Application Layer): Die Applikationsebene beschreibt die Anwendungen, die Daten und die Services, die die Geschäftsprozesse unterstützen.
* Technologieebene (Technology Layer): Die Technologieebene beschreibt die IT-Systeme, die Infrastruktur und die Ressourcen, die die Anwendungen und Services unterstützen.
* Strategie- und Motivationsebene (Strategy & Motivation Layer): Die Strategie- und Motivationsebene beschreibt die Ziele, die Visionen und die Werte, die die Unternehmensarchitektur unterstützen.
* Implementierung und Migrationsebene (Implementation & Migration Layer): Die Implementierung und Migrationsebene beschreibt die Pläne und Prozesse, die zur Umsetzung und Migration der Unternehmensarchitektur erforderlich sind.

Diese Ebenen können verwendet werden, um eine umfassende Darstellung der Unternehmensarchitektur zu erstellen.
Sie können auch verwendet werden, um die Beziehungen zwischen den verschiedenen Aspekten der Unternehmensarchitektur zu visualisieren.
Darüber hinaus bietet Archimate eine Reihe von Elementen und Beziehungen, die verwendet werden können, um die Unternehmensarchitektur zu beschreiben. Diese Elemente und Beziehungen sind in den fünf Ebenen organisiert.

* Elemente: Elemente sind die Bausteine von Archimate-Modellen. Sie können verwendet werden, um die verschiedenen Aspekte der Unternehmensarchitektur zu beschreiben.
* Beziehungen: Beziehungen beschreiben die Verbindungen zwischen Elementen. Sie können verwendet werden, um die Beziehungen zwischen den verschiedenen Aspekten der Unternehmensarchitektur zu visualisieren.

Beispiele für den Einsatz von Archimate im Rahmen des Architekturmanagements umfassen:

* Kommunikation: Archimate kann verwendet werden, um komplexe Architekturen zu kommunizieren und zu verstehen. Dies ist wichtig für die Zusammenarbeit zwischen verschiedenen Stakeholdern, z. B. IT-Fachleuten, Geschäftsanwendern und Führungskräften.
* Planung: Archimate kann verwendet werden, um Architekturen zu planen und zu entwerfen. Dies kann dazu beitragen, sicherzustellen, dass Architekturen den Anforderungen der Organisation entsprechen.
* Kontrolle: Archimate kann verwendet werden, um Architekturen zu kontrollieren und zu verwalten. Dies kann dazu beitragen, sicherzustellen, dass Architekturen im Einklang mit den Unternehmenszielen bleiben.
* Transformation: Archimate kann verwendet werden, um Architekturen zu transformieren. Dies kann dazu beitragen, Organisationen zu modernisieren und zu verbessern.

## Ebenen des Referenzmodells {#reference-model}

Das Referenzmodell stellt den Kern der in der Referenzarchitektur abgebildeten Architektur dar.
Innerhalb des Referenzmodell werden ausschließlich die Architektur- und Lösungsbausteine (Wertströme, Prozesse, IT-Systeme und Informationsobjekte, etc.) der föderalen IT-Architektur dargestellt.
Eine Darstellung von Elementen, die nicht Teil der föderalen IT-Architektur sind, kann anschließend innerhalb von Architekturmustern erfolgen.
Zur Strukturierung unterscheiden wir in drei unterschiedliche Ebenen:

- [Wertstromebene](#value-stream)
- [Prozess- und Informationsebene](#process-and-information)
- [Applikations- und Datenebene](#application-and-data)

### Wertstromebene {#value-stream}

Prozessorientierte Referenzarchitekturen beziehen sich immer auf einen **Wertstrom**.
Ein Wertstrom kann als eine Ende-zu-Ende Betrachtung aller Wertschöpfungsschritte verstanden werden, die nacheinander oder parallel durchgeführt werden, um einem Stakeholder ein definiertes Resultat (Ergebnis) zu liefern (vgl. [Beziehung von Wertströmen zu anderen Konzepten der Unternehmensarchitektur in TOGAF](https://pubs.opengroup.org/togaf-standard/business-architecture/value-streams.html#_Toc95288330)).
Wertströme können durch Einrichtungen der öffentlichen Verwaltung auf verschiedensten föderalen Ebenen realisiert werden.

Bei der Identifikation einzelner Wertschöpfungsschritte sollte steht darauf geachtet werden, dass aus dem Wertschöpfschritt ein erkennbarer Mehrwert aus Sicht der Zielgruppen entsteht.
Der Fokus der Betrachtung liegt auf Ebene der Wertschöpfungsschritte also insbesondere *nicht* auf abgebildeten Funktionalitäten oder Prozessdetails.

Ein Wertstrom kann im Kontext föderaler Referenzarchitekturen für alle im föderalen Kontext erbrachten Leistungen identifiziert und beschrieben werden.
Wichtige Informationsquellen sind bestehenden Aktivitäten von Organisationen, das Wissen von Fachexpert:innen über föderal gleichartige Aufgaben- und Aktivitätsbereiche und die insbesondere auch die Perspektive von externen Stakeholdern in ihrer Interaktion mit der öffentlichen Verwaltung.

Abgrenzend von einzelnen Wertschöpfungsschritten, die durch das Resultat anderer Wertschöpfungsschritte ausgelöst werden, wird der Wertstrom durch den Bedarf oder eine initiale Aktivität eines zentralen Stakeholders ausgelöst.

Repräsentiert wird der Wertstrom über das ArchiMate-Element „Value Stream“.

#### Ziele der Wertstromebene {#value-stream-objectives}

* Identifikation der Stakeholder, die an der Wertschöpfung beteiligt sind, weil diese entweder der **Auslöser** oder **Empfänger** des Wertstroms sind oder an der Durchführung beteiligt sind
* Umfang des Betrachtungsgegenstands festlegen und Abgrenzung von anderen Wertströmen
* Schnittstellen und Abhängigkeiten zu anderen Wertströmen (bspw. in Form von konkreten Inputs oder konzeptionellen oder infrastrukturellen Grundlagen) auf einer strategischen Ebene identifizieren
* Beschreibung des Wertbeitrags, der durch die Prozess- und IT-Umsetzung generiert werden soll, durch die Zerlegung des Wertstroms in einzelne Wertschöpfungsschritte und deren Resultate (Outcomes).
* Darstellung, welche strategische Anforderungen auf den Wertstrome einwirken

#### ArchiMate-Darstellung der Wertstromebene {#value-stream-archimate}

| Begrifflichkeit | korrespondienrendes ArchiMate-Element |
|-----------------|---------------------------------------|
| Wertstrom | Value Stream |
| Wertschöpfungsschritt | Value Stream |
| Stakeholder des Wertstroms | Stakeholder |
| Resultat (eines Wertstroms oder Wertschöpfungsschritts) | Outcome |
| Strategische Anforderungen | Requirement |

### Prozess- und Informationsebene {#process-and-information}

**Prozesse** stellen eine Operationalisierung von **Wertströmen** und **Wertschöpfungsschritten** dar.
**Prozesse** werden in Referenzarchitekturen als **Geschäftsprozesse** abgebildet (Archimate-Element: Business Process).
Prozesse beschreiben, wie ein Wertstrom durch eine Serie von Arbeitsschritten umgesetzt werden kann, um die für den Wertstrom definierten Resulatate zu realisieren.

Prozesse werden in mehrere Detailierungsebenen zerlegt:

* Level-1-Prozesse realisieren einzelne Wertschöpfungsschritte. Ein einzelner Wertschöpfungsschritt kann durch einen oder mehrere Level-1-Prozesse abgebildet werden.
* Level-2-Prozesse sind immer Teil eines Level-1-Prozesses und zerlegen den Level-1-Prozess in Schritte, die für dessen Umsetzung notwendig sind. Dabei sollte vermieden werden, umfangreiche Bearbeitungslogik und Detailaktivitäten abzubilden. Ein Großteil der Relationen zu anderen Architekturebenen der Referenzarchitektur wird auf Ebene der Level-2-Prozesse abgebildet.
* Level-3-Prozesse sind Detailabbildungen eines Level-2-Prozesses einschließlich aller konkreten und logischen Abläufe z.B. in Form eines BPMN-, DMN- oder UML-Modells. Für die Referenzarchitekturen werden Level-3-Prozesse in der Regel nur in Ausnahmefällen erstellt, wenn diese für das Verständnis des Prozesses notwendig ist.

In der Referenzarchitektur sind Prozesse als abstrakte, durchführungsunabhängige und fachübergreifende Musterabbildungen von konkreten Prozessen zu verstehen.
Die abstrakten Musterabbildungen der Prozesse müssen in der Praxis von Organisationen der öffentlichen Verwaltung und anderen Prozessteilnehmenden in konkrete, durchführbare Prozessen umgesetzt werden.
Prozessteilnehmende in der Referenzarchitektur sind daher Rollen (z.B. „zuständige Stelle“) und keine konkreten Personen oder Organisationen (z.B. „Meldebehörde Frankfurt“).

**Informationsobjekte** werden in Referenzarchitekturen als **Geschäftsobjekte** abgebildet (Archimate-Element: Buisiness Object).
Sie müssen bedeutsam für den Ablauf bzw. Durchführung eines Geschäftsprozesses sein.
Geschäftsobjekte können abstrakte Konzepte darstellen, die nicht 1:1 einem Datenobjekt entsprechen.
Beispielsweise kann auch eine Zahlung ein Geschäftsobjekt darstellen, welches wiederum aus den Geschäftsobjekten Zahlungsaufforderung und Zahlungsnachweis bestehen könnte.
Geschäftsobjekte werden aus Inputs und Outputs eines Prozesses abgleitet.

#### Ziele der Prozess- und Informationsarchitekturebene {#process-and-information-objectives}

* Identifikation aller grundlegenden Aktivitätsbereiche und deren Zusammenspiel, um den Betrachtungsgegenstand Ende-zu-Ende zu verstehen und eine Ausgangsbasis für die IT-Unterstützungsplanung zu schaffen.
* Informationsstrukturen, deren Lebenszyklus und Informationsflüsse zwischen Akteur:innen identifizieren, um potentielle Optimierungsbedarfe auf organisatorischer und fachlicher Ebene zu erkennen.
* Verantwortlichkeiten für die Durchführung von Prozessbestandteilen und deren Fachspezifität verstehen, um Potentiale und Grenzen für zentrale Basiskomponenten und Infrastrukturen zu erkennen.

#### ArchiMate-Darstellung der Prozess- und Informationsebene {#process-and-information-archimate}

:::info
TODO: Tabelle mit Abbildung von Begriffen auf Archimate-Elemente
:::

### Applikations- und Datenebene {#application-and-data}

:::info
TODO
:::

#### Ziele der Applikations- und Datenebene {#application-and-data-objectives}

:::info
TODO
:::

#### ArchiMate-Darstellung der Prozess- und Informationsebene {#application-and-data-archimate}

:::info
TODO: Tabelle mit Abbildung von Begriffen auf Archimate-Elemente
:::

## ArchiMate-Modellierungskonventionen {#archimate}

Als Grundlage für die Modellierung von Architekturen verwenden wir die [Modellierungssprache ArchiMate](https://www.opengroup.org/archimate-forum/archimate-overview).
Allen Referenzarchitekturen liegt ein gemeinsames, ArchiMate-basiertes Metamodell zugrunden.

Das Metamodell definiert die in den Referenzarchitekturen verwendeten ArchiMate-Elemente und -Relationen.
Hierbei erfolgt zur Komplexitätsreduktion eine Einschränkung auf ein Subset der Elemente und Realtionen aus dem ArchiMate-Standard.
Bei Bedarf werden wir das hier dargestellte Metamodell nachträglich erweitern oder anpassen.

![Metamodell der Föderalen Referenzarchitekturen](/images/reference-architecture-methodology/meta-model.svg)

## Elemente des ArchiMate-Standards {#archimate-elements}

:::info
TODO: Beschreibung der genutzten Elemente des ArchiMate-Standards
:::