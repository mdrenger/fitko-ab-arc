# Richtlinie für Infrastruktur-Domains

Neben der Domain `fitko.de` für öffentliche Webauftritte nutzen wir die Domains `fitko.net` und `fitko.dev` für den Betrieb von Infrastrukturkomponenten.

## Einheitliche Terminologie für Betriebsumgebungen

Um Abstimmungen zw. den Teams verschiedener Infrastruktur-Komponenten zu erleichtern und ein einheitliches Bild nach außen abzugeben, wollen wir uns auf eine einheitliche Terminologie für die Bezeichnung von Betriebsumgebungen einigen.

Typische Umgebungen sind „Produktionsumgebung“, „Stage-Umgebung“ für Integrationstests, „Testumgebung“ und „Entwicklungsumgebung“.

Im Folgenden sollen die Umgebungen gegenübergestellt werden.

| Umgebung | Technischer Bezeichner | Zweck und Zielgruppe |
| -------- | ---------------------- | -------------------- |
| Produktivumgebung | `prod`  | **Zweck**: Eine Produktivumgebung dient der produktiven Nutzung einer Infrastruktur.<br/>**Synonyme**: Produktionsumgebung, Produktion |
| Stage-Umgebung    | `stage` | **Zweck**: Eine Stage-Umgebung ist eine identisch zur Produktivumgebung konfigurierte Betriebsumgebung und dient der Sicherstellung der Kompatabilität von angebundenen Systemen mit neuen Versionen der Infrastrukturkomponente. Angebundene Systeme können in der Stage-Umgebung im Falle von Updates der Infrastrukturkomponente oder der angebundenen Systeme selbst ihre korrekte Funktionsweise validieren. Zudem dient die Stage-Umgebung der Gewährleistung einer reibungslosen Funktionalität von Updates der Infrastruktur-Komponente selbst, bevor diese auf der Produktivumgebung ausgerollt werden. Stage-Umgebungen unterliegen keinerlei Verfügbarkeitsgarantien und dürfen nicht für produktive Zwecke genutzt werden.<br/>**Synonyme**: Referenzumgebung (nicht empfohlen: ~~`refz`~~), Staging-Umgebung (nicht empfohlen: ~~`staging`~~), Preproduktions-Umgebung (nicht empfohlen: ~~`preprod`~~), Integrationsumgebung (nicht empfohlen: ~~`int`~~) |
| Testumgebung      | `test`  | **Zweck**: Eine Testumgebung dient der Durchführung von frühen Anbindungstests und der Erprobung neuer Features. Testumgebungen sollten daher nach Möglichkeit allen Interessierten ohne Freigabe-Prozess zur freien Nutzung zur Verfügung stehen. Testumgebungen unterliegen keinerlei Verfügbarkeitsgarantien und dürfen nicht für produktive Zwecke genutzt werden. Zudem dürfen keine personenbezogenen Echtdaten in eine Testumgebung eingespielt werden.<br/>**Synonyme**: Testing-Umgebung (nicht empfohlen: ~~`testing`~~), Demo-Umgebung (nicht empfohlen: ~~`demo`~~) |
| Entwicklungsumgebung | `dev` | **Zweck**: Eine Entwicklungsumgebung dient der Durchführung von Entwicklungsarbeiten und der internen Erprobung neuer Funktionalitäten. Entwicklungsumgebungen sollten nicht öffentlich zur Verfügung gestellt werden. Entwicklungsumgebungen unterliegen keinerlei Verfügbarkeitsgarantien und dürfen nicht für produktive Zwecke genutzt werden. Zudem dürfen keine personenbezogenen Echtdaten in eine Entwicklungsumgebung eingespielt werden.<br/>**Synonyme**: Dev-Umgebung, interne Entwicklungsumgebung (nicht empfohlen: ~~`devintern`~~, ~~`intern`~~) |

Per Konvention werden **Produktiv- und Stage-Umgebungen** von FITKO-Produkten immer unter der Domain `fitko.net` betrieben.
**Test- und Entwicklungsumgebungen** werden stattdessen immer unter der Domain `fitko.dev` betrieben.

## Aufbau von Infrastruktur-Domains

Der empfohlene Aufbau von Infrastruktur-Domains folgt folgendem Schema:
- `<systemname>.fitko.net` für Produktiv-Umgebungen (auf die Angabe des technischen Bezeichners `prod` wird hier bewusst verzichtet)
- `stage.<systemname>.fitko.net` für Stage-Umgebungen
- `test.<systemname>.fitko.dev` für Testumgebungen
- `dev.<systemname>.fitko.dev` für Entwicklungsumgebungen