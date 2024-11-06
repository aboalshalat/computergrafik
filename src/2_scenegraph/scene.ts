import { Orb } from "./orb";
import { Scenegraph } from "./scenegraph";
import { Cuboid } from "../1_scene/cuboid";
import { vec3 } from "gl-matrix";
import { KeyboardControls } from "./keyboard control";

/**
 * Represents a scene to be rendered in WebGL.
 */
export class Scene {
    private readonly scenegraph: Scenegraph;
    private readonly cube: Cuboid;
    private readonly keyboard: KeyboardControls;
    private readonly sonne: Orb;
    private readonly erde: Orb;
    private readonly mond: Orb;
    private readonly mars: Orb;

    public constructor() {
        this.sonne = new Orb(0.2, 7.25, 0, 0);
        this.erde = new Orb(0.15, 23.45, 0.6, 0);
        this.mond = new Orb(0.04, 1.54, 0.2, 5.145);
        this.mars = new Orb(0.075, 25.19, 0.9, 1.85);
        this.cube = new Cuboid(vec3.fromValues(0, 0, 0), 1, 1, 1);
        this.keyboard = new KeyboardControls();

        this.keyboard.addChild(this.sonne);
        this.sonne.addChild(this.mars);
        this.sonne.addChild(this.erde);
        this.erde.addChild(this.mond);

        this.scenegraph = new Scenegraph(this.keyboard);
    }
    public draw(): void {
        this.scenegraph.draw();
    }
}
