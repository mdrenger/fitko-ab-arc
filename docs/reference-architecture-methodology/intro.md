---
sidebar_position: 1
---

# Einleitung

## Was ist eine Referenzarchitektur?

Eine Referenzarchitektur ist eine idealtypische Musterlösung für einen definierten Anwendungsbereich.
Sie beschreibt implementierungsunabhängig das Verhalten und Zusammenspiel von Architekturbausteinen.
Es handelt sich bei Referenzarchitekturen also *nicht* um Lösungsarchitekturen, die konkret implementiert werden.
Vielmehr sind Referenzarchitekturen Verallgemeinerungen über eine Vielzahl ähnlicher Lösungen für wiederkehrende Problemstellungen.
Referenzarchitekturen unterstützen Entscheidungsträger:innen, Architekt:innen, Verfahrensverantwortliche und viele anderen Stakeholder, zum Beispiel als gemeinsame Gesprächsgrundlage, Referenzrahmen, Entscheidungshilfe, Anleitung oder Best Practice.

:::tip Glossar
Eine Definition des Begriffs „Referenzarchitektur“ findet sich auch [im übergreifenden Architekturmanagement-Glossar](../glossary.md#referenzarchitektur).
:::

## Was ist eine Föderale Referenzarchitektur?

Föderale Referenzarchitekturen beziehen sich auf übergreifende Anwendungsbereiche im Kontext der öffentlichen Verwaltung, welche die gemeinsame IT-Infrastruktur von Bund und Ländern oder gemeinsame IT-Vorhaben betreffen (z.B. Umsetzungsprojekte des IT-Planungsrates, Einer-für-Alle-Leistungen, etc.).
Bei solchen Anwendungsbereichen kann es sich um breite Wertschöpfungsschritte (z.B. die Umsetzung von Antragszustellungs- oder Widerspruchsverfahren), aber auch um konkretere Fragestellungen handeln.
Eine Referenzarchitektur im föderalen Kontext regelt unter anderem die Rolle zentraler föderaler Basiskomponenten und benennt, welche Architekturvorgaben und Standards in der Realisierung konkreter Lösungen gelten.

Grundlegend nehmen föderale Referenzarchitekturen zwei verschiedene Betrachtungsperspektiven ein:
Prozessorientierte Referenzarchitekturen folgen in ihrer Betrachtung dem Verlauf eines bestimmten Wertstromes oder Verwaltungsprozesses.
Sie zeigen die Abhängigkeiten zu geltenden Vorschriften, Datenbeständen, und IT-Anwendungen entlang der verschiedenen Wertschöpfungs- und Prozessschritte auf.
Prozessorientierte Referenzarchitekturen sind der Schwerpunkt der hier vorgestellten Methode. Technologieorientierte Referenzarchitekturen stellen dagegen technische Anwendungsfälle in den Mittelpunkt.

Im föderalen Kontext überspannen Referenzarchitekturen mehrere Abstraktionsebenen.
Die in dieser Methodik vorgestellten Ebenen sind die Wertstromebene, die Prozess- und Informationsarchitekturebene, sowie die Applikationsarchitekturebene.
Sie bilden den Kern Prozessorientierter föderaler Referenzarchitekturen.
Referenzarchitekturen können zudem sogenannte Architekturmuster enthalten. Diese beschreiben empfohlene technische Lösungsmuster für die Realisierung einzelner Funktionen und Prozesse.

:::info
Eine Föderale Referenzarchitektur sollte in sich konsistent und verständlich sein, sodass diese auch ohne Zuhilfenahme des hier vorliegenden methodischen Rahmenwerks verstanden und genutzt werden kann.
Die vorliegende Vorgehensmethode liefert darüber hinaus weitere Informationen über Sinn und Zweck von Referenzarchitekturen und unterstützt durch methodische Vorgaben bei der Entwicklung und Fortschreibung von Referenzarchitekturen.
So soll insbesondere sichergestellt werden, dass alle Föderalen Referenzarchitekturen untereinander konsistent aufgebaut sind und eine einheitliche Methodik und Sprache verwenden.
:::

## Ziele und Mehrwerte der Referenzarchitekur

Die Komplexität und Dezentralität der Föderalen IT-Landschaft erfordert ein zielgerichtetes, strukturiertes und gemeinsames Vorgehen bei der Realisierung von Digitalisierungsvorhaben der öffentlichen Verwaltung.
Ein gemeinsames und effizientes Vorgehen erfordert standardisierte Architekturen.
Referenzarchitekturen können als Strukturierungs- und Planungsinstrument zu einer ressourceneffizienten digitalen Transformation der öffentlichen Verwaltung beitragen.

### Wirkmechanismen der Referenzarchitekturen

Die föderalen Referenzarchitekturen zielen in erster Linie auf zwei Hauptanwendungsfälle ab:

* Unterstützung der **individuellen Bebauungs- und Lösungsplanung in Bund, Ländern und Kommunen**, sowie die
* Unterstützung der **Portfolioplanung des IT-Planungsrat (Projekte, Produkte, Standards, Basiskomponenten von Bund und Ländern im Einflussbereich des IT-PLR)**.

Damit wirken die Föderalen Referenzarchitekturen primär auf das Portfoliomanagement des IT-Planungsrates und die individuelle Bebauungsplanung von Bund, Ländern und Kommunen[​](https://preview.docs.fitko.dev/arc/!24/reference-architecture-methodology/intro#wirkungsmechanismen-der-referenzarchitekturen-auf-itplr-portfoliomanagement-und-individuelle-bebauungsplanung-von-bund-l%C3%A4ndern-und-kommunen "Direkter Link zur Überschrift") ein.

### Kernziele

Die Föderalen Referenzarchitekturen verfolgen 4 Kernziele:

* Schaffung eines allgemein anerkannten Rahmens für das föderale Architekturmangement, mit dem Analysen und Vorschläge mit anderen Stakeholdern besprochen werden können
* Hilfestellung für klare und informierte Entscheidungsfindung in föderalen Architektur-, Standardisierungs- und Umsetzungsvorhaben durch Bereitstellung von Planungsinformationen (Gesamtsicht des IST-Zustandes, detaillierte fachbezogene Detailsichten, bestehende Planungen, Umsetzungsstände, relevante Standards, Vorgaben, Basiskomponenten, etc.)
* Unterstützung der Produktmanagemer:innen und Produkt-Teams föderaler Basiskomponenten bei der Optimierung des Zusammenspiels von Produkten und Standards des IT-Planungsrates
* Unterstützung von Entscheider:innen in IT-Planungsrat und nachgeordneten Gremien bei der Bewertung der architektonischen Auswirkungen strategischer Entscheidungen und Ziele auf fachliche Wertschöpfungsketten und Vermeidung von Fehlinvestitionen, Parallelentwicklungen sowie übermäßiger und widersprüchlicher Vorgaben

### Mehrwerte

Föderale Referenzarchitekturen unterstützen die digitale Transformation in Behörden auf allen föderalen Ebenen und bieten viele Mehrwerte für die öffentliche Verwaltung als Ganzes.
Sie stellen dabei einen gemeinsamen Rahmen oder ein Leitbild dar, das als Richtschnur für die Gestaltung und Implementierung von IT-Systemen der Verwaltung dient.

Neben den übergreifenden Mehrwerten für die öffentliche Verwaltung wirken Referenzarchitekuren auch positiv auf die Arbeit im Föderalen Architekturmanagement selbst.
Sie dienen als gemeinsamer Nenner und Leitfaden für Arbeitsgruppen im Architekturmanagement, erleichtern die Zusammenarbeit und steigert die Effizienz und Effektivität der Architekturaktivitäten.

Durch die Umsetzung der oben genannten Kernziele schaffen Föderale Referenzarchitekturen eine Reihe von konkreten Mehrwerten:

* **Gemeinsames Verständnis**: Referenzarchitekturen schaffen ein gemeinsames Vokabular und ein einheitliches Verständnis von fachlichen oder technischen Konzepten, was die Kommunikation und Zusammenarbeit zwischen Stakeholdern auf allen föderalen Ebenen erleichtert.
* **Best Practices und Standards**: Referenzarchitekturen konsolidieren Branchenstandards und Best Practices. Dies unterstützt dabei, bewährte Ansätze anzuwenden und das Rad nicht neu zu erfinden.
* **Konsistente Architekturentscheidungen**: Referenzarchitekturen können konsistente und abgestimmte Entscheidungen fördern.
* **Unterstützung der Transformationsplanung**: Referenzarchitekturen bilden eine gute Grundlage für die Planung von Veränderungen und die Bewertung von deren Auswirkungen auf die Gesamtarchitektur
* **Strategiefähigkeit**: Durch verbesserte Analysefähigkeiten und Schaffung eines allgemein anerkannten Diskussionsrahmens verbessern Referenzarchitekturen die Strategiefähigkeit der Management-Ebene.
* **Verbesserte Integration und Interoperabilität**: Durch einen einheitlichen Fach- und Technologierahmen und die Etablierung gemeinsamer Mechanismen zum Informationsaustausch wird das Zusammenspiel von Softwaresystemen erleichtert.
* **Komplexitätsreduktion**: Durch Vermeidung redundanter Funktionalitäten, eine verbesserte Portfolioübersicht und die Beseitigung von Redundanzen kann die Komplexitä der Gesamt-IT-Landschaft reduziert werden, was eine effizientere Ressourcennutzung ermöglicht.
* **Erhöhung der Umsetzungsgeschwindigkeit**: Als Template oder Schablone können Referenzarchitekturen dazu beitragen, die Komplexität von Designentscheidungen zu reduzieren und Entwicklungsprozesse zu beschleunigen.
* **Risikominderung**: Durch die Verwendung bewährter Referenzarchitekturen können Risiken vermeiden, die mit unerprobten oder ad-hoc Architekturansätzen verbunden sind.
* **Schnellere Einarbeitung**: Referenzarchitekturen beschreiben gesamtheitliche Sichten auf komplexe IT-Landschaften und ermöglichen so eine schnell Einarbeitung in neue Domänen oder Technologien.
* **Verbesserung der Governance-Fähigkeit**: Referenzarchitekturen können als Ausgangsbasis für die Etablierung einer wirkungsvollen Architekturgovernance dienen, um die Konformität und Konsistenz von zentral oder dezentral entwickelten Lösungen überprüfen zu können.
* **Basis für Weiterbildung**: Referenzarchitekturen können als Schulungs- und Lernmittel verwenden werden, um Fähigkeiten und Kenntnisse über die Föderale IT-Landschaft kontinuierlich zu erweitern.
* **Wissensexternalisierung**: Referenzarchitekturen führen implizites und im föderalen IT-Ökosystem verstreutes Wissen zusammen und stellen es in einem strukturierten, visuell und aufbereitet zur Verfügung.