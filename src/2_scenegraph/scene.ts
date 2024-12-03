import { Orb } from "./orb";
import { Scenegraph } from "./scenegraph";
import { Cuboid } from "../1_scene/cuboid";
import { vec3, vec4 } from "gl-matrix";
import { KeyboardControls } from "./keyboard control";
import { Orbit } from "./orbit";
import { Camera } from "../3_shapes/camera";
import { SGNode } from "./sgnode";
import { Light } from "../4_material_light/light";

/**
 * Represents a scene to be rendered in WebGL.
 */
export class Scene {
    private readonly scenegraph: Scenegraph;
    private readonly root: SGNode;
    private readonly keyboard: KeyboardControls;
    private readonly camera: Camera;
    private readonly light: Light;

    private readonly sonne: Orb;
    private readonly sonnenOrbit: Orbit;
    private readonly erde: Orb;
    private readonly erdOrbit: Orbit;
    private readonly mond: Orb;
    private readonly mondOrbit: Orbit;
    private readonly mars: Orb;
    private readonly marsOrbit: Orbit;

    public constructor() {
        this.sonne = new Orb(0.3, 7.25, 25.38);
        this.sonne.setColor(vec4.fromValues(1.0, 0.8, 0.0, 1.0));
        this.sonnenOrbit = new Orbit(0, 0, 0);

        this.erde = new Orb(0.15, 23.45, 1);
        this.erde.setColor(vec4.fromValues(0.1, 0.8, 0.1, 1.0));
        this.erdOrbit = new Orbit(0.5, 0.0, 365);

        this.mond = new Orb(0.05, 1.54, 27.32);
        this.mond.setColor(vec4.fromValues(0.6, 0.6, 0.6, 1.0));
        this.mondOrbit = new Orbit(0.15, 5.145, 27.32);

        this.mars = new Orb(0.08, 25.19, 1.03);
        this.mars.setColor(vec4.fromValues(1.0, 0.2, 0.2, 1.0));
        this.marsOrbit = new Orbit(0.8, 1.85, 687);

        this.camera = new Camera(1, 3);
        this.camera.translate(0, 0, 2);
        this.keyboard = new KeyboardControls(this.camera);
        this.root = new SGNode();
        this.light = new Light(vec4.fromValues(0, 0, 0.0, 1.0), vec4.fromValues(1.0, 1.0, 1.0, 1.0), vec4.fromValues(1.0, 1.0, 1.0, 1.0), vec4.fromValues(1.0, 1.0, 1.0, 1.0));

        this.root.addChild(this.camera);
        this.root.addChild(this.keyboard);
        this.root.addChild(this.light);

        this.keyboard.addChild(this.sonnenOrbit);

        this.sonnenOrbit.addChild(this.sonne);
        this.sonnenOrbit.addChild(this.erdOrbit);
        this.sonnenOrbit.addChild(this.marsOrbit);

        this.erdOrbit.addChild(this.erde);
        this.erdOrbit.addChild(this.mondOrbit);

        this.mondOrbit.addChild(this.mond);
        
        this.marsOrbit.addChild(this.mars);

        this.scenegraph = new Scenegraph(this.root);
    }
    public draw(): void {
        this.scenegraph.draw();
    }
}
