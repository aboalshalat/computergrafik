// Objekte erstellen
import {Component} from "./component"
import {Scenegraph} from "./scenegraph"

// Objekt 1
let component1 = new Component("Objekt1");

// Objekt 2
let component2 = new Component("Objekt2");
//...


// Szene bauen
component1.addChild(component2);


// zeichne Szenegraph, gebe Wurzelobjekt als Start
let scene = new Scenegraph(component1);

scene.draw();
