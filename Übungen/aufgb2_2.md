## Aufgabe Kamera

Die Shader einer Browser-basierten Computergrafik-Anwendung nutzen typischerweise eine ProjektionsMatrix und eine ModelViewMatrix.

Anstelle einer ModelViewMatrix können auch zwei getrennte Matrizen ModelMatrix und ViewMatrix eingesetzt werden.

In dieser Aufgabe verwenden Sie drei getrennte Matrizen ProjektionsMatrix, ViewMatrix und ModelMatrix.

Für die folgenden Teilaufgaben gehen Sie von der typischen "Standard-Nutzung" dieser Matrizen analog zum Praktikum aus. Spezielle Anwendungsfälle (z.B. Schattenberechnung) sind nicht Bestandteil der Aufgabe.

1. Skizzieren Sie eine Szene mitden folgenden Elementen:
   * einem (globalen) Koordinatensystemursprung,
   * einer Kamera und
   * einem Objekt "Strichmännchen".

   lllustrieren Sie innerhalb dieser Grafik, wie die drei oben genannten Matrizen die genannten Elemente der Szene in einen Zusammenhang stellen bzw. wo die Matrizen Anwendung finden.
   Erläutern Sie kurz, wozu die einzelnen Matrizen dienen.

2. In welchem Shader finden die oben genannten Matrizen Üblicherweise ihre grundlegende Verwendung? Geben Sie ein kurzes Code-Fragment an, aus dem diese wichtigste Nutzung hervorgeht. Eine einzelne Zeile kann dabei ausreichen. Benennen (Erläutern) Sie kurz die Bedeutung von zusätzlichen Elementen im Code-Fragment bzw. in der Code-Zeile.
3. Skizzieren Sie das Prinzip der Parallelprojektion und der Zentralprojektion. Sie kinnen sich jeweils auf eine zwei- dimensionalen Skizze beschranken.
4. Nehmen Sie nun an, dass eine Szene einmal mit Hilfe der Parallelprojektion und einmal mit Hilfe der Zentralprojektion dargestellt wird. 
Wie wirken sich die unterschiedlichen Projektionen aus, d.h. welcher Effekt lasst sich beobachten?
