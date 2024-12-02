# Computergrafik - Aufgabenblatt 4 - WiSe 2024/25
<sup>Prof. Dr. Kathrin Ungru
Peter Weßeler, M.Sc.
<sup>

### Ziel

In diesem Praktikum beschäftigen Sie sich mit dem Thema Shading und dem Phong-Beleuchtungsmodell. Sie geben Ihrer Szene ein realistischeres Aussehen indem Sie Licht- und Materialeigenschaften setzen und diese im Shader verarbeiten.

### Spielregeln

Das Praktikum gilt als bestanden, wenn alle Aufgaben dieses Arbeitsblattes erfolgreich bearbeitet und vorgestellt wurden. Bereiten Sie Ihre Abgabe gut vor. Ergänzen Sie jede Aufgabe mit handschriftlich Skizzen und Erklärungen, die sie am Ende präsentieren können.

### Literatur

1. Nieschwitz et al "Computergrafik und Bildverarbeitung, Band I: Computergrafik", 12 Beleuchtung und Schattierung"

### Benötigte Ausstattung
- Ihr Ergebnis aus Aufgabenblatt 3 
- Branch pr4 im Git Repository der Veranstaltung (https://git.fh-muenster.de/vclab/cg/cg-wise24)

## Aufgabe P9 - Phong-Beleuchtungsmodell1

Tauschen Sie Ihren Shader gegen das vorgegebene Shader-Paar *./shaders/phong[vertex,fragment].glsl* zur Realisierung des Phong-Shadings. Fügen Sie dem Shader Kommentare hinzu, die die einzelnen Beleuchtungsschritte verdeutlichen. Welche Komponente des Phong-Beleuchtungsmodells fehlt? Fügen Sie die fehlende Komponente hinzu. Machen Sie sich klar, was die einzelnen Variablen im Shader bedeuten. (Hier sind Skizzen sinnvoll.)
Uberlegen Sie auch, welche Funktion die Beleuchtungskomponente **emissiv**, die nicht zum ursprunglichen Phong-Beleuchtungsmodell gehört, haben könnte.

>**Hinweis**: Beim Phong-Beleuchtungsmodell und dem Phong-Shading handelt es sich um unterschiedliche Dinge. Beachten Sie ferner, dass Shading nicht die Shader bezeichnet.

## Aufgabe P10 - Material Und Licht

Geben Sie der Szene Licht, indem Sie eine Punktlichtquelle als Sonne erstellen. Geben Sie außerdem den einzelnen Komponenten Materialeigenschaften wie Gold, Silber oder Jade.

- Ermitteln Sie die Vertex-Normalen fur den Quader und die Kugel und reichen Sie diese an den Shader weiter. 

![1_image_0.png](1_image_0.png){width="800" height="600" style="display: block; margin: 0 auto"}

Kontrollieren Sie die Normalen im Shader, indem Sie diese als Farbwerte ausgeben.

- Binden Sie die vorgegebenen Klassen *Light* und *Material* in Ihr Programm ein und fugen Sie Licht und Materialeigenschaften an geeigneter Stelle in Ihren Szenegraphen ein.

>**Hinweis**: a) Das Licht muss im Szenengraph gesondert behandelt werden, da die Position des Lichts im Raum nicht automatisch im Shader berechnet werden kann. b) Ob ein Knoten von der Klasse *Light* ist, überprüfen Sie in TypeScript mit *instanceof*.

## Aufgabe P11 - Blinn-Beleuchtungsmodell 2

In der Praxis wird häufig das Blinn-Beleuchtungsmodell[^1] (auch Blinn-Phong-Modell) als Standard-Beleuchtungsmodell verwendet. Setzen Sie das Blinn-Beleuchtungsmodell in Ihrem Programm um. Überarbeiten Sie hierzu den Phong-Fragment-Shader an der geeigneten Stelle. Wo liegen die Unterschiede zwischen beiden Verfahren? Was ist der Vorteil des Blinn-Shadings? (Achtung: Das Blinn-Shading wurde nicht in der Vorlesung besprochen!)

[^1]:Phong, B. T. (1975). Illumination for computer generated pictures. Communications of the ACM, 18(6). 2Blinn, J. F. (1977, July). Models of light reflection for computer synthesized pictures. In Proceedings of the 4th annual conference on Computer graphics and interactive techniques.