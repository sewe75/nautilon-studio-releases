# Nautilon Studio

Gestalte das Display in deinem PC-Gehäuse: eigene Bilder und Videos, Sensorwerte, Uhrzeit und Wetter, für Windows 11.

**[Zur Website](https://sewe75.github.io/nautilon-studio-releases/)** mit [geführter Einrichtung](https://sewe75.github.io/nautilon-studio-releases/setup.html) und [Anleitungen](https://sewe75.github.io/nautilon-studio-releases/howto.html)

[English version below](#english)

![Nautilon Studio mit Themes und Einstellungen für den Hintergrund](screenshot.png)

## Funktionen

- **Themes** mit eigenem Bild, Video oder eingebautem Effekt; Import und Export
- **Anzeigen** für CPU, GPU, RAM, Laufwerk, Netzwerk, Uhrzeit, Datum und Wetter, frei angeordnet
- **Spielerkennung:** Das Theme wechselt automatisch zum laufenden Spiel
- **Beleuchtung:** Mainboard, Lüfter und LED-Streifen leuchten auf Wunsch in der Farbe des Themes. Dafür nutzt die App das freie Programm [OpenRGB](https://openrgb.org/). Neu und bisher nur an einem PC mit Gigabyte-Mainboard geprüft
- **WoW Forever:** auf Wunsch mit deinem Charakter. Die Werte sind nicht live: WoW speichert sie aus technischen Gründen erst, wenn du dich ausloggst, den Charakter wechselst oder das Spiel beendest
- Schneller Theme-Wechsel über das Symbol neben der Uhr
- Deutsch und Englisch

## Unterstützte Displays

| Display | Anschluss | Stand |
| --- | --- | --- |
| Displays mit 462 × 1920, die Windows als Monitor erkennt | Monitor | unterstützt |
| Thermalright Trofeo Vision 9.16 | USB | unterstützt |
| [AURUMPC Nautilon LCD Showcase](https://aurumpc.com/products/design-nautilon-lcd-mit-9-16-lcd-screen-app-und-7x-120mm-farbigen-gehauseluftern-mit-einstellbarer-argb-beleuchtung) | USB | unterstützt |
| Jonsbo DS916 | USB | eingebaut, gleicher Anschluss wie beim Nautilon, einzeln noch nicht geprüft |

Der Link zu AURUMPC ist kein Affiliate-Link, wir verdienen nichts daran.

Ohne Display zeigt die App eine Vorschau.

## Installation

1. Unter [Releases](https://github.com/sewe75/nautilon-studio-releases/releases/latest) die Datei herunterladen, die auf `-setup.exe` endet.
2. Datei starten. Der Installer hat kein Windows-Zertifikat, deshalb warnt SmartScreen: „Weitere Informationen“ → „Trotzdem ausführen“. Startet die Datei nicht: Rechtsklick → „Eigenschaften“ → unter „Allgemein“ den Haken bei „Zulassen“ setzen → „OK“. Ist Smart App Control eingeschaltet, kann Windows Teile der App oder die ganze App blockieren, dagegen hilft „Zulassen“ normalerweise nicht. Trifft es nur den Sensor-Dienst, fehlen CPU-Temperatur und CPU-Leistung.
3. Für CPU-Temperatur und CPU-Leistung in den Einstellungen den Treiber [PawnIO](https://pawnio.eu/) installieren.

Gibt es eine neue Version, zeigt die App oben rechts „Update“ und auf dem Display einen kleinen Hinweis. Installiert wird erst, wenn du zustimmst.

## Datenschutz

Es gibt kein Konto und keine Nutzungsstatistik. Ins Internet geht die App nur für:

- **Wetter:** Der eingetragene Ort geht an [Open-Meteo](https://open-meteo.com/). Ohne Ort bleibt das Wetter aus.
- **WoW-Charakter:** Das Bild kommt von Blizzards Bildserver.
- **Updates:** Die App fragt nach dem Start und dann alle sechs Stunden bei GitHub nach einer neuen Version. Das kannst du in den Einstellungen abschalten.
- **PawnIO und OpenRGB:** erst, wenn du in den Einstellungen darauf klickst.

## Nutzungsbedingungen und Haftungsausschluss

**Du nutzt Nautilon Studio auf eigenes Risiko.** Die App wird kostenlos und ohne Zusage für Funktion oder richtige Messwerte bereitgestellt.
Sie spricht manche Displays direkt über USB an und steuert auf Wunsch über OpenRGB die Beleuchtung, beides ohne Freigabe der Hersteller. Die Haftung ist beschränkt, soweit das Gesetz es erlaubt.

Es gelten die vollständigen [Nutzungsbedingungen](TERMS.md). Beim ersten Start musst du ihnen in der App zustimmen.

## Lizenz

**Private und andere nicht kommerzielle Nutzung ist kostenlos erlaubt, kommerzielle Nutzung ist untersagt.**
Verbindlich ist die [PolyForm Noncommercial License 1.0.0](LICENSE.md) (englisch).

Bestandteile von Dritten behalten ihre eigenen Lizenzen, siehe [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).
Die Sensorwerte liefert unter anderem [LibreHardwareMonitor](https://github.com/LibreHardwareMonitor/LibreHardwareMonitor) (MPL-2.0).

Dieses Repository enthält die fertigen Installer und die Website, nicht den Quellcode von Nautilon Studio. Unter [third-party-source](third-party-source) liegt der Quellcode der mitgelieferten PawnIO-Module (LGPL-2.1).

Nautilon Studio ist ein privates Projekt und steht in keiner Verbindung zu AURUMPC, Jonsbo, Thermalright, OpenRGB oder Blizzard Entertainment.
Genannte Marken gehören ihren Inhabern.

---

## English

Design the display in your PC case: your own pictures and videos, sensor readings, time and weather, for Windows 11.

**[Visit the website](https://sewe75.github.io/nautilon-studio-releases/en/)** with a [guided setup](https://sewe75.github.io/nautilon-studio-releases/en/setup.html) and [how-tos](https://sewe75.github.io/nautilon-studio-releases/en/howto.html)

**Features:** themes with your own picture, video or a built-in effect; readings for CPU, GPU, RAM, drive, network, time, date and weather; automatic theme per game; lighting that matches the theme through the free program [OpenRGB](https://openrgb.org/) (new, only tested on one PC with a Gigabyte mainboard); your WoW Forever character (not live: for technical reasons, WoW saves its data only when you log out, switch characters or quit the game); German and English.

**Displays:** 462 × 1920 displays that Windows treats as a monitor are supported. The [AURUMPC Nautilon LCD Showcase](https://aurumpc.com/products/design-nautilon-lcd-mit-9-16-lcd-screen-app-und-7x-120mm-farbigen-gehauseluftern-mit-einstellbarer-argb-beleuchtung) (not an affiliate link, we earn nothing from it) and the Thermalright Trofeo Vision 9.16 are supported over USB. The Jonsbo DS916 is built in with the same connection as the Nautilon but not yet tested on its own.

**Installation:** download the file ending in `-setup.exe` from [Releases](https://github.com/sewe75/nautilon-studio-releases/releases/latest) and run it. The installer has no Windows certificate, so SmartScreen warns: "More info" → "Run anyway". If the file does not start: right-click → "Properties" → tick "Unblock" under "General" → "OK". If Smart App Control is on, Windows may block parts of the app or all of it, and "Unblock" normally does not help against that. If only the sensor service is blocked, CPU temperature and power are missing. CPU temperature and power need the [PawnIO](https://pawnio.eu/) driver, which you can install from the app's settings.

**Privacy:** no account, no usage statistics. The app goes online only for weather (the place you enter is sent to Open-Meteo), for the WoW character's picture (Blizzard's image server), to ask GitHub for a new version after the start and every six hours (you can turn this off in the settings), and for PawnIO and OpenRGB when you click for them.

**Terms and disclaimer:** you use the app at your own risk. It is free and comes without any promise that it works or shows correct readings, and liability is limited as far as the law allows. The full [terms of use](TERMS.md#terms-of-use-and-disclaimer) apply, and you must agree to them in the app at first start.

**License:** private and other noncommercial use is free, commercial use is not permitted. The [PolyForm Noncommercial License 1.0.0](LICENSE.md) applies. Third-party components keep their own licenses, see [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt).

This repository holds the installers and the website, not the source code of Nautilon Studio. The source code of the included PawnIO modules (LGPL-2.1) is in [third-party-source](third-party-source). Nautilon Studio is a private project and is not affiliated with AURUMPC, Jonsbo, Thermalright, OpenRGB or Blizzard Entertainment. Trademarks belong to their owners.
