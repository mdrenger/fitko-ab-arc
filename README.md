# Template für eine Basic-Docusaurus-Seite

**Nutzung**:

1. Zuerst sollte dieses Projekt hier kopiert, geforkt bzw. geklont werden
2. Austauschen von Projektvariablen (siehe unten)
3. Dokumentation des Inhalts
4. Deployment via CI/CD

## Ersetzen von Projekt-Variablen


Die folgenden Begriffe sollten in allen Dateien des Projektes gesucht und ersetzt werden.

| Label        | Beschreibung                                                           |
|--------------|------------------------------------------------------------------------|
| PROJECT_NAME | Name des Projektes, das dokumentiert werden soll z. B. `Super Service` |
| PROJECT_SLUG | URL-Slug des Projektes z. B. `super-service`                           |

## Dokumentation des Inhalts

Für Inhalte können generell Markdown-Dateien verwendet werden. Markdown ist eine einfache Art und Weise Texte einfach und schnell zu formatieren [(mehr)](https://www.markdownguide.org/getting-started/). Diese Dateien Enden auf `.md`. Daneben gibt es noch Dateien mit der Endung `.mdx`. Diese nutzen MDX, eine Erweiterung von Markdown, um JSX-Komponenten (in diesem Fall React Komponenten) in das Markdown einzubetten [(mehr)](https://mdxjs.com).

Ein Beispiel hierfür ist die Nutzung der ApiSpec-Komponente, die erlaubt eine OpenAPI-Spezifikation via RapiDoc einzubetten.


```jsx
import ApiSpec from '@site/src/components/ApiSpec'

<ApiSpec />
```

### Versionierte Dokumentation

Versionierung der Dokumentation ist [hier](https://docusaurus.io/docs/versioning) beschrieben.

### Die Navigationselemente

Navigationselemente werden in der Datei `docusaurus.config.js` unter `themeConfig > navbar` konfiguriert. Die weitere bzw. genauere Nutzung der Navigationsleiste ist [hier](https://docusaurus.io/docs/versioning) beschrieben.

### Die Seitennavigation

Die Seitennavigation ist in `sidebar.js` definiert. Hierin können Einträge/slugs/DocumentIds gruppiert und aufgelistet werden. Die Seitenleiste wird nur auf Seiten angezeigt, die auch in der Seitennavigationsdefinition aufgeführt sind.

Weitere Informationen sind in der [Dokumentation](https://docusaurus.io/docs/sidebar) zu finden.

## Deployment via CI/CD

Das Deployment ist aktuell in `.gitlab-ci.yml` vordefiniert. Sie funktioniert, wie folgt: 

![CI/CD](cicd.png)

In einem ersten Schritt wird die Dokumentation immer gebaut und überprüft. Zur Überprüfung gehört hier u. a. die Validierung interner Links bzw. korrekte Bild-URLs.

Danach wird im Falles des Standard-Branches (`main`) diese gebaute Version live veröffentlicht, aktuell auf Uberspace. Ist der betroffene Branch nicht der `main`-Branch, dann wird die gebaute Version in einer Review-Umgebung veröffentlicht, um sie z. B. vor einem Merge zentral zu überprüfen.

Der hier als letztes dargestellte Job `stop:preview` wird ausgeführt, wenn der Merge-Request geschlossen wurde, der zugehörige Branch gelöscht wurde oder die Lebenszeit der Umgebung abgelaufen ist (diese ist in `.gitlab-ci.yml` auf 14 Tage festgelegt). Sollte die Review-Umgebung dennoch noch einmal notwendig sein, so kann sie manuell über die Weboberfläche von Gitlab deployed werden.

Wenn die CI/CD Konfiguration angepasst werden soll, dann kann entsprechend der [Gitalb CI Dokumentation](https://docs.gitlab.com/ee/ci/) eine eigene Konfiguration in der `.gitlab-ci.yml` definiert werden.
