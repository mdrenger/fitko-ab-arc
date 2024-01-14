---
sidebar_position: 1
---

# Wertstromebene

Prozessorientierte Referenzarchitekturen beziehen sich immer auf einen **Wertstrom**.  
Ein Wertstrom kann als eine Ende-zu-Ende Betrachtung aller Wertschöpfungsschritte verstanden werden, die nacheinander oder parallel durchgeführt werden, um einem Stakeholder ein definiertes Resultat (Ergebnis) zu liefern (vgl. [Beziehung von Wertströmen zu anderen Konzepten der Unternehmensarchitektur in TOGAF](https://pubs.opengroup.org/togaf-standard/business-architecture/value-streams.html#_Toc95288330)).
Wertströme können durch Einrichtungen der öffentlichen Verwaltung auf verschiedensten föderalen Ebenen realisiert werden.

Bei der Identifikation einzelner Wertschöpfungsschritte sollte steht darauf geachtet werden, dass aus dem Wertschöpfschritt ein erkennbarer Mehrwert aus Sicht der Zielgruppen entsteht.
Der Fokus der Betrachtung liegt auf Ebene der Wertschöpfungsschritte also insbesondere *nicht* auf abgebildeten Funktionalitäten oder Prozessdetails.

Ein Wertstrom kann im Kontext föderaler Referenzarchitekturen für alle im föderalen Kontext erbrachten Leistungen identifiziert und beschrieben werden.
Wichtige Informationsquellen sind bestehenden Aktivitäten von Organisationen, das Wissen von Fachexpert:innen über föderal gleichartige Aufgaben- und Aktivitätsbereiche und die insbesondere auch die Perspektive von externen Stakeholdern in ihrer Interaktion mit der öffentlichen Verwaltung.

Abgrenzend von einzelnen Wertschöpfungsschritten, die durch das Resultat anderer Wertschöpfungsschritte ausgelöst werden, wird der Wertstrom durch den Bedarf oder eine initiale Aktivität eines zentralen Stakeholders ausgelöst.

Repräsentiert wird der Wertstrom über das ArchiMate-Element „Value Stream“.

## Ziele der Wertstromebene {#objectives}

* Identifikation der Stakeholder, die an der Wertschöpfung beteiligt sind, weil diese entweder der **Auslöser** oder **Empfänger** des Wertstroms sind oder an der Durchführung beteiligt sind
* Umfang des Betrachtungsgegenstands festlegen und Abgrenzung von anderen Wertströmen
* Schnittstellen und Abhängigkeiten zu anderen Wertströmen (bspw. in Form von konkreten Inputs oder konzeptionellen oder infrastrukturellen Grundlagen) auf einer strategischen Ebene identifizieren
* Beschreibung des Wertbeitrags, der durch die Prozess- und IT-Umsetzung generiert werden soll, durch die Zerlegung des Wertstroms in einzelne Wertschöpfungsschritte und deren Resultate (Outcomes).
* Darstellung, welche strategische Anforderungen auf den Wertstrome einwirken

## ArchiMate-Darstellung der Wertstromebene {#archimate}

| Begrifflichkeit | korrespondienrendes ArchiMate-Element |
|-----------------|---------------------------------------|
| Wertstrom | Value Stream |
| Wertschöpfungsschritt | Value Stream |
| Stakeholder des Wertstroms | Stakeholder |
| Resultat (eines Wertstroms oder Wertschöpfungsschritts) | Outcome |
| Strategische Anforderungen | Requirement |

## Sichten der Wertstromebene {#views}

:::info
TODO: Beschreibung der Sichten der Wertstomebene
:::