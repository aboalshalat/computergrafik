# Aufgabenblatt 3

## Ziel

In diesem Praktikum beschäftigen Sie sich mit Kamera und Viewport. Sie realisieren eine perspektivische Projektion. Außerdem integrieren Sie eine Animation in Ihre Szene.

## Spielregeln

Das Praktikum gilt als bestanden, wenn alle Aufgaben dieses Arbeitsblattes erfolgreich bearbeitet und vorgestellt wurden. Bereiten Sie Ihre Abgabe gut vor. Ergänzen Sie jede Aufgabe mit handschriftlich Skizzen und Erklärungen, die sie am Ende präsentieren können.

## Literatur

- glMatrix Dokumentation: http://glmatrix.net 
- https://developer.mozilla.org/en-US/docs/Web/API/window/requestAnimationFrame 
- https://webgl2fundamentals.org/webgl/lessons/webgl-animation.html

## Benötigte Ausstattung

- Ihr Ergebnis aus Aufgabenblatt 2
- Klonen Sie Branch pr3 im Git Repository der Veranstaltung (https://git.fh-muenster.de/vclab/cg/
cg-wise22)

## Aufgabe P6 - Kamera (Projektion)

Fügen Sie Ihrem Ergebnis aus **Aufgabenblatt 2** eine Kamera hinzu (neue Klasse). Integrieren Sie die Berechnung einer perspektivischen Projektion in die Kamera. Arbeiten Sie hierzu mit der Projektionsmatrix. Zur Berechnung der Projektionsmatrix können Sie die Methoden von *glMatrix* nutzen. Skizzieren Sie die Parameter in einem Schaubild
(Stichwort: Sichtvolumen/Frustum). 
- Welcher Parameter entspricht dem Zoom? 
- Was definiert das Sichtfeld? 

Verändern Sie den Zoom mit Hilfe der Keyboardsteuerung.

Überprüfen Sie, ob der Z-Buffer eingeschaltet ist! Wozu dient der Z-Buffer? 

>⚠️**Hinweis**: Standardmäßig befindet sich bei der Perspektivprojektion der Betrachter im Ursprung der Welt
(Szene). Die Szene muss daher vom Ursprung wegbewegt werden, um diese betrachten zu können.

## Aufgabe P7 - Kamera (Viewport)

Implementieren Sie einen dynamisch an das Browserfenster angepassten Viewport. Erlauben Sie dabei auch eine Veränderung der Fenstergröße. Achten Sie darauf, dass die 3D-Szene durch den Viewport nicht verzerrt wird.

>⚠️**Hinweis**: Dynamisch lässt sich die Breite und Höhe des aktuellen Browserfensters mit window.innerWidth und window.innerHeight ermitteln

## Aufgabe P8 - Szene (Animation)

Erweitern Sie Ihr Sonnensystem. Wenn nicht schon geschehen, integrieren Sie eine Kugel (*sphere.ts*) als Grundobjekt fur die Himmelskörper (Ausnahme: Mond).

| Himmelskörper (Orb)   | Umlaufperiode [Tage]   | Rotationsperiode [Tage]   |
|------------------------|------------------------|---------------------------|
| Mars                   | 687                    | 1,03                      |
| Erde                   | 365                    | 1                         |
| Mond                   | 27,32                  | 27,32                     |
| Sonne                  | 0                      | 25,38                     |

Bringen Sie Ihr Sonnensystem in Bewegung. Beachten Sie dabei die Werte in der Tabelle und setzen Sie relative Geschwindigkeiten ein. Im einfachen Fall animieren Sie die Szene in Abhängigkeit von der Framerate. Allerdings ist dies nicht ganz sauber. Realisieren Sie daher in einem zweiten Schritt eine Animation in Abhängigkeit von der Zeit.

Was ist der Unterschied zwischen beiden Animations-Möglichkeiten?

>⚠️**Hinweis**: Es wird einfacher, wenn Sie fur Animationen eigene Knoten einführen. Sollten Sie eine bestimme Klassenstruktur z.B. Orb, Orbit gewählt haben, können Sie innerhalb der Klasse z.B. im Konstruktor mit this.addChild(node) Unterbäume/-zweige generieren. 

>⚠️**Achtung:** Die Klasse ist nun Wurzel des Unterzweiges und somit evtl. nicht mehr der richtige Eltern-Knoten in ihrem ursprünglich modellierten Szenegraphen. Es hilft auch hier, den Szenegraphen zu skizzieren und zunächst visuell passend zu erweitern!


