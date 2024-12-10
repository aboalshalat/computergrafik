## Das Cohen-Sutherland-Verfahren

Nutzen Sie den Algorithmus zur Beschneidung (Clipping) von Liniensegmenten, sodass sie innerhalb eines rechteckigen Fensters liegen. Der Algorithmus verwendet verschiedene "Region Codes", um zu bestimmen, ob und wie ein Liniensegment beschnitten werden muss.

Bestimmen Sie die zu zeichnenden Linensegmente.


## Transformationen
![test](targetTransf.png)
Tranformationen sind selten eindeutig. Geben Sie eine zusammengesetzte
Transformationen inkl. Multiplikationsreihenfolge an, die das unten abgebildete Objekt aus dem
Ursprung (Quadrat A) in die definierte Zielposition (Quadrat B) transformieren. Sie können hierfür
die Basistransformationen wie folgt definieren:

    • Translationen entlang der x-, y- oder z-Achse: Tx, Ty oder Tz
    • Rotationen um die x-, y- oder z-Achse: Rx, Ry oder Rz und
    • Skalierungen entlang der x-, y- oder z-Achse: Sx, Sy oder Sz

Wichtig ist die Art der Transformation und richtige Angabe der Reihenfolge. 

## Licht
Übung: Phong-Beleuchtungsmodell
Gegeben:
Phong-Beleuchtungsmodell

**Gegeben:**

- Ein Punkt $P$ auf einer Oberfläche.
- Eine Lichtquelle mit Position $L = (10, 10, 10)$.
- Der Beobachter befindet sich an der Position  $V = (0, 0, 10)$.
- Der Normalenvektor der Oberfläche am Punkt  $P$ ist  $N = (0, 0, 1)$.
- Der Punkt  $P$ hat die Materialeigenschaften:
  - Umgebungsreflexionskoeffizient:  $d_a = 0.1$
  - Diffuser Reflexionskoeffizient:  $d_d = 0.7$
  - Spekularer Reflexionskoeffizient:  $d_s = 0.5$
  - Glanzexponent: $n = 10$
- Lichtintensität: $I = (1, 1, 1)$
- Umgebungslichtintensität: $I_a = (0.2, 0.2, 0.2)$

**Aufgabe:**

1. Berechne die Beleuchtungsstärke $I_{\text{total}}$ am Punkt $P$ unter Verwendung des Phong-Beleuchtungsmodells.