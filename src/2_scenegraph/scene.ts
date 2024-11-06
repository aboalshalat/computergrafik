import { Orb } from "./orb";
import { Scenegraph } from "./scenegraph";
import { Cuboid } from "../1_scene/cuboid";
import { vec3, vec4 } from "gl-matrix";
import { KeyboardControls } from "./keyboard control";

/**
 * Represents a scene to be rendered in WebGL.
 */
export class Scene {
    private readonly scenegraph: Scenegraph;
    private readonly keyboard: KeyboardControls;
    private readonly sonne: Orb;
    private readonly erde: Orb;
    private readonly mond: Orb;
    private readonly mars: Orb;

    public constructor() {
        this.sonne = new Orb(0.2, 7.25, 0, 0);
        this.sonne.setColor(vec4.fromValues(1.0, 0.8, 0.0, 1.0));
        console.log(this.sonne.getColor());

        this.erde = new Orb(0.1, 23.45, 0.6, 0);
        this.erde.setColor(vec4.fromValues(0.1, 0.8, 0.1, 1.0));

        this.mond = new Orb(0.02, 1.54, 0.2, 5.145);
        this.mond.setColor(vec4.fromValues(0.6, 0.6, 0.6, 1.0));

        this.mars = new Orb(0.05, 25.19, 0.9, 1.85);
        this.mars.setColor(vec4.fromValues(1.0, 0.2, 0.2, 1.0));

        this.keyboard = new KeyboardControls();

        this.keyboard.addChild(this.sonne);
        this.sonne.addChild(this.erde);
        this.sonne.addChild(this.mars);
        this.erde.addChild(this.mond);

        this.scenegraph = new Scenegraph(this.keyboard);
    }
    public draw(): void {
        this.scenegraph.draw();
    }
}
