import { Orb } from "./orb";
import { Scenegraph } from "./scenegraph";
import { Cuboid } from "../1_scene/cuboid";
import { mat4, vec3, vec4 } from "gl-matrix";
import { KeyboardControls } from "./keyboard control";
import { Orbit } from "./orbit";
import { Camera } from "../3_shapes/camera";
import { SGNode } from "./sgnode";
import { Light } from "../4_material_light/light";
import { Material } from "../4_material_light/material";
import { Texture } from "../5_texture/texture";

import myImage from "../../assets/earth.jpg"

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

        this.mond = new Orb(0.05, 1.54, 27.32, false);
        this.mond.setColor(vec4.fromValues(0.6, 0.6, 0.6, 1.0));
        this.mondOrbit = new Orbit(0.15, 5.145, 27.32);

        this.mars = new Orb(0.08, 25.19, 1.03);
        this.mars.setColor(vec4.fromValues(1.0, 0.2, 0.2, 1.0));
        this.marsOrbit = new Orbit(0.8, 1.85, 687);

        this.camera = new Camera(0.1, 100);
        this.keyboard = new KeyboardControls(this.camera);
        this.keyboard.translate(0, 0, 2);
        this.root = new SGNode();
        this.light = new Light(vec4.fromValues(0.0, 0, 0.0, 1.0), vec4.fromValues(1.0, 1.0, 1.0, 1.0), vec4.fromValues(1.0, 1.0, 1.0, 1.0), vec4.fromValues(1.0, 1.0, 1.0, 1.0));

        this.root.addChild(this.keyboard);
        this.root.addChild(this.sonnenOrbit);
        this.root.addChild(this.light);

        const cuboid = new Cuboid(vec3.create(), 0.5, 0.5, 0.5);
        this.keyboard.addChild(this.camera);

        const goldMaterial = new Material(vec4.fromValues(.75, .61, .23, 1.0), vec4.fromValues(.25, .20, .07, 1.0), vec4.fromValues(.75, .61, .23, 1.0), vec4.fromValues(.63, .56, .37, 1.0), 51.2);
        this.sonnenOrbit.addChild(goldMaterial);
        goldMaterial.addChild(this.sonne);
        this.sonnenOrbit.addChild(this.erdOrbit);
        this.sonnenOrbit.addChild(this.marsOrbit);

        const erdeTextur = new Texture(myImage);
        const jadeMaterial = new Material(vec4.fromValues(0, 0, 0, 0), vec4.fromValues(.14, .22, .16, 0.9), vec4.fromValues(.54, .89, .63, 0.9), vec4.fromValues(.32, .32, .32, 0.9), 12.8);
        this.erdOrbit.addChild(erdeTextur);
        erdeTextur.addChild(jadeMaterial);
        jadeMaterial.addChild(this.erde);   
        this.erdOrbit.addChild(this.mondOrbit);

        const silberMaterial = new Material(vec4.fromValues(0, 0, 0, 0), vec4.fromValues(.19, .19, .19, 1.0), vec4.fromValues(.51, .51, .51, 1.0), vec4.fromValues(.51, .51, .51, 1.0), 51.2);
        this.mondOrbit.addChild(silberMaterial);
        silberMaterial.addChild(this.mond);
        
        const poliertesBronzeMaterial = new Material(vec4.fromValues(0, 0, 0, 0), vec4.fromValues(.25, .15, .06, 1.0), vec4.fromValues(.40, .24, .10, 1.0), vec4.fromValues(.77, .46, .20, 1.0), 76.8);
        this.marsOrbit.addChild(poliertesBronzeMaterial);
        poliertesBronzeMaterial.addChild(this.mars);

        this.scenegraph = new Scenegraph(this.root);
    }
    public draw(): void {
        this.scenegraph.draw();
    }
}
