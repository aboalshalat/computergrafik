import { Orb } from "./orb";
import { Scenegraph } from "./scenegraph";
import { Cuboid } from "../1_scene/cuboid";
import { vec3, vec4 } from "gl-matrix";
import { KeyboardControls } from "./keyboard control";
import { Orbit } from "./orbit";

/**
 * Represents a scene to be rendered in WebGL.
 */
export class Scene {
    private readonly scenegraph: Scenegraph;
    private readonly keyboard: KeyboardControls;
    private readonly sonne: Orb;
    private readonly erde: Orb;
    private readonly erdOrbit: Orbit;
    private readonly mond: Orb;
    private readonly mondOrbit: Orbit;
    private readonly mars: Orb;
    private readonly marsOrbit: Orbit;

    public constructor() {
        this.sonne = new Orb(0.3, 7.25);
        this.sonne.setColor(vec4.fromValues(1.0, 0.8, 0.0, 1.0));

        this.erde = new Orb(0.15, 23.45);
        this.erde.setColor(vec4.fromValues(0.1, 0.8, 0.1, 1.0));
        this.erdOrbit = new Orbit(0.5, 0.0);

        this.mond = new Orb(0.05, 1.54);
        this.mond.setColor(vec4.fromValues(0.6, 0.6, 0.6, 1.0));
        this.mondOrbit = new Orbit(0.15, 5.145);

        this.mars = new Orb(0.08, 25.19);
        this.mars.setColor(vec4.fromValues(1.0, 0.2, 0.2, 1.0));
        this.marsOrbit = new Orbit(0.8, 1.85);

        this.keyboard = new KeyboardControls();

        //TODO Szengraph Skizze

        this.keyboard.addChild(this.sonne);
        this.sonne.addChild(this.erdOrbit);
        this.erdOrbit.addChild(this.erde);
        this.erde.addChild(this.mondOrbit); 
        this.mondOrbit.addChild(this.mond);
        this.sonne.addChild(this.marsOrbit);
        this.marsOrbit.addChild(this.mars);

        this.scenegraph = new Scenegraph(this.keyboard);
    }
    public draw(): void {
        this.scenegraph.draw();
    }
}
