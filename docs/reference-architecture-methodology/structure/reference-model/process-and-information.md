---
sidebar_position: 2
---

# Prozess- und Informationsebene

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

## Ziele der Prozess- und Informationsarchitekturebene {#objectives}

* Identifikation aller grundlegenden Aktivitätsbereiche und deren Zusammenspiel, um den Betrachtungsgegenstand Ende-zu-Ende zu verstehen und eine Ausgangsbasis für die IT-Unterstützungsplanung zu schaffen.
* Informationsstrukturen, deren Lebenszyklus und Informationsflüsse zwischen Akteur:innen identifizieren, um potentielle Optimierungsbedarfe auf organisatorischer und fachlicher Ebene zu erkennen.
* Verantwortlichkeiten für die Durchführung von Prozessbestandteilen und deren Fachspezifität verstehen, um Potentiale und Grenzen für zentrale Basiskomponenten und Infrastrukturen zu erkennen.

## ArchiMate-Darstellung der Prozess- und Informationsebene {#archimate}

:::info
TODO: Tabelle mit Abbildung von Begriffen auf Archimate-Elemente
:::

## Sichten der Prozess- und Informationsarchitekturebene {#views}

:::info
TODO: Beschreibung der Sichten der Prozess- und Informationsebene
:::