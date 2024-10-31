
# Computergrafik - Aufgabenblatt 2 - WiSe 2024/25
<sup>Peter Weßeler, M.Sc.   -    Prof. Dr. Kathrin Ungru<sup>

Ziel: In diesem Praktikum lernen Sie mit Hilfe eines Szenegraphen eine komplexe 3D Szene aufzubauen.

## Spielregeln

Das Praktikum gilt als bestanden, wenn alle Aufgaben dieses Arbeitsblattes erfolgreich bearbeitet und vorgestellt wurden. Bereiten Sie Ihre Abgabe gut vor. Ergänzen Sie jede Aufgabe mit handschriftlichen Skizzen und Erklärungen, die sie am Ende präsentieren können.

### Literatur

glMatrix Dokumentation: http://glmatrix.net

## Benötigte Ausstattung

- 3D Würfel aus P3
- Klonen Sie Branch pr2 im Git Repository der Veranstaltung (https://git.fh-muenster.de/vclab/cg/cg-wise24)

| Himmelskörper     | Mittlerer Radius des Orbits [Mio. km]   | Durchmesser [km]    | Neigung des Orbits    | Neigung des Äquators zum Orbit | Zentralkörper |  Grundobjekte |
|-------------------|------------------------|----------|------------|----------------------|-------------|----------|
| Mars              | 230                    | 6800     | 1,85&deg;      | 25,19&deg;               | Sonne       | Kugel    |
| Erde              | 150                    | 12800    |  0&deg;        | 23,45&deg;               | Sonne       | Kugel    |
| Mond              | 0,384                  | 3476     | 5,145&deg;     | 1,54&deg;                | Erde        | Würfel |
| Sonne             | 0                      | 1392000  |   0&deg;       | 7,25&deg;                | Sonne       | Kugel    |

## Aufgabe P4 - Szenegraph

Fertigen Sie eine Skizze eines Szenegraphen an, der die tabellarisch aufgefuhrten Elemente eines Sonnensystems
enthält und hierarchisch anordnet. In src/szenegraph ist der Rohbau fur einen *Szenegraph* gegeben. Eine einfache Szene wird auf Basis des gegebenen Szenegraphen in src/index.ts erzeugt. Offnen Sie zur Weiterarbeit die Entwicklerkonsole Ihres Internetbrowsers.
Erzeugen Sie mit Hilfe der gegebenen *Szenegraph* Struktur, die hierarchische Szene aus Ihrer Skizze und geben Sie die **Parameter** der **Himmelskörper** in der Tabelle als Text an geeigneter Stelle in der Hierarchie aus. Uberprüfen
Sie die Ausgabe Ihres Szenegraphen mit Hilfe des Formatierungstools auf http://jsbeautifier.org.

>⚠️**Hinweis**: Achten Sie auch hier auf Objektorientiertheit. Ein guter Ansatz ist beispielsweise die Erstellung der Objekte Orb und **Orbit**, in denen jeweils sich wiederholende Teile des Szenegraphen gekapselt werden.

## Aufgabe P5 - Szene (Interaktion)

Integrieren Sie die bestehende Szene in Ihren Szenegraphen. Geben Sie nun statt Text, hierarchisch angeordnete 3D Objekte aus. Realisieren Sie alle Parameter aus der Tabelle (s.o.) und skalieren Sie diese wenn nötig sinnvoll fur die Darstellung. Nutzen Sie Ihren Würfel als Platzhalter für das Kugel-Grundobjekt. Optional: Erstellen Sie ein neues 3D Grundobjekt *Kugel*. Gehen Sie wie folgt vor:
- Erstellen Sie eine Klasse *Scene* in der Sie den Szenegraphen aufbauen. Erweitern Sie Ihren Szenegraphen, so dass statt Text eine 3D Szene im Browser ausgegeben wird.

- Ergänzen Sie dabei die Klasse *Scenegraph* so, dass hierarchische Transformationen durchgefuhrt werden
können. Fugen Sie der Klasse hierzu einen *Matrix-Stack* hinzu und verschieben Sie die *Model-View-Matrix* aus *webglstart.ts* als Membervariable in *Scenegraph* ein. Setzen Sie sich mit der Bedeutung des *Matrix-Stack* im Szenegraph auseinander und fugen ihn und die *Model-View-Matrix* an der richtigen Stelle in den Quellcode ein.

- Es ist außerdem sinnvoll, dass jeder Knoten (*SGNode*) des Szenegraphen eine eigene Transformations-Matrix
(T*Knoten*) erhält, die in *Scenegraph* zur Berechnung der aktuellen gesamt *Model-View-Matrix* (T) verwendet wird.

- Binden Sie am Ende auch Ihre Tastatursteuerung als Knoten in den Szenegraphen ein.

Alle Elemente wie Grundobjekte (Kugel, Würfel) und Transformationen, sind Teil des Szenegraphen und werden
somit von der Klasse *SGNode* abgeleitet. Achten Sie beim Design Ihres Codes auf Objektorientiertheit!

>⚠️**Hinweis**: In *scene.ts* sollten sich nun keine *Model-View-Matrizen* und Matrizenoperationen mehr befinden. Hier sollte nun lediglich die Szene initialisiert werden.