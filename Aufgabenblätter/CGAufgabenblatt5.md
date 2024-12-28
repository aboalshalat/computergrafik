# Aufgabenblatt 5

### Ziel

In diesem Praktikum integrieren Sie Texturen in ihre Szene. Sie bauen eine komplexe Szene und bewegen den Beobachter durch den Raum.

### Spielregeln

Das Praktikum gilt als bestanden, wenn alle Aufgaben dieses Arbeitsblattes erfolgreich bearbeitet und vorgestellt wurden. Bereiten Sie Ihre Abgabe gut vor. Ergänzen Sie jede Aufgabe mit handschriftlich Skizzen und Erklärungen, die sie am Ende präsentieren können.

### Literatur

https://webgl2fundamentals.org/webgl/lessons/webgl-3d-textures.html Benötigte Ausstattung
- Ihr Ergebnis aus Aufgabenblatt 4 - Branch pr5 im Git Repository der Veranstaltung (https://git.fh-muenster.de/vclab/cg/cg-wise24)
- *./assets/* - *./src/texture/* - *./src/gamecontroller/* (optional)
- Anderungen in ¨ *webpack.config.js* - Anderungen in ¨ *tsconfig.json*

| Himmelskörper | Mittlerer Radius des Orbits [Mio. km] | Durchmesser | Neigung des Orbits | Neigung des Äquators zum Orbit | Zentralkörper | Umlaufperiode [Tage] | Rotationsperiode [Tage] |
|-------------|------------------------|---------|------------|-----------------|-------------|--------|--------------|
| Neptun      | 4500                   | 49500   | 1,77&deg;      | 29,58&deg;          | Sonne       | 60152  | 0,80         |
| Uranus      | 2800                   | 51100   | 0,77&deg;      | 97,86&deg;          | Sonne       | 30664  | 0,75         |
| Saturn      | 1400                   | 120500  | 2,48&deg;      | 26,73&deg;          | Sonne       | 10753  | 0,43         |
| Jupiter     | 800                    | 143000  | 1,04&deg;      | 3,12&deg;           | Sonne       | 4329   | 0,41         |
| Venus       | 110                    | 12100   | 3,40&deg;      | 177,36&deg;         | Sonne       | 226    | 243          |
| Merkur      | 60                     | 4900    | 7,00&deg;      |   0&deg;           | Sonne       | 88     | 58,65        |
| Mars        | 230                    | 6800    | 1,85&deg;      | 25,19&deg;          | Sonne       | 687    | 1,03         |
| Erde        | 150                    | 12800   |   0&deg;       | 23,45&deg;          | Sonne       | 365    | 1            |
| Mond        | 0,384                  | 3476    | 5,145&deg;     | 1,54&deg;           | Erde        | 27,32  | 27,32        |
| Sonne       | 0                      | 1392000 |   0&deg;       | 7,25&deg;           | Sonne       | 0      | 25,38        |

## Aufgabe P12 - Szene (Vollständiges Sonnensystem)

Vervollständigen Sie Ihr Sonnensystem auf Basis der obigen Tabelle. Dies sollte schnell gemacht sein, wenn Sie durchgehend sinnvoll objektorientiert gearbeitet haben, indem sie Objekte mit gleichen Eigenschaften in Klassen zusammengefasst haben. Andernfalls erhalten Sie nun die Gelegenheit, Ihre Architektur noch einmal anzupassen und/oder zu überarbeiten. 

### Aufgabe P13 - Textur

>**Hinweis**: Laden Sie die .jpg-Bilder, wie aus dem Beispiel in *texture.ts* hervorgehend Erweitern Sie ihre Szene so, dass Sie Texturen auf die Objekte laden können. Gehen Sie dabei wie folgt vor:

- Skizzieren Sie zunächst auf Papier, wie die 2D Textur auf das jeweilige 3D Objekt gemappt wird.

- Ordnen Sie jedem Vertex Ihres Objektes eine Textur-Koordinate zu. Übergeben Sie die Textur-Koordinaten ähnlich wie die Vertices und Normalen an den Vertex-Shader. Überprüfen Sie die Richtigkeit ihres Ergebnisses, indem sie die Textur-Koordinaten pixelweise als rot-grün-Werte der Fragment-Farbe interpretieren. 
- Integrieren Sie die Klasse Texture in Ihren Szenegraph und laden Sie eine beliebige Textur auf die 3D Objekte.

![1_image_0.png](texture.png)

Zum Zeichnen der Textur ist der Fragment-Shader anzupassen. Achten Sie darauf, dass die Beleuchtungseigenschaften erhalten bleiben! Verrechnen Sie hierzu die Texturfarbe auf geeignete Art und Weise mit der Beleuchtungsstärke.

### Aufgabe P14 - Kameraflug (First Person View)

Steuern Sie durch das Sonnensystem wie in einem Raumschiff. [Optional] Führen Sie die Steuerung mit einem Gamecontroller durch.
>**Hinweis**: Nun ist es wichtig, dass die Kamera Matrix invertiert wird, bevor sie an den Shader übergeben wird, so dass der Ursprung in der Kamera liegt und nicht in der Mitte des Universums.