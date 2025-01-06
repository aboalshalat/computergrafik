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

import earthImage from "../../assets/earth.jpg";
import marsImage from "../../assets/mars.jpg";
import neptunImage from "../../assets/neptun.jpg";
import uranusImage from "../../assets/uranus.jpg";
import merkurImage from "../../assets/merkur.jpg";
import venusImage from "../../assets/venus.jpg";
import saturnImage from "../../assets/saturn.jpg";
import jupiterImage from "../../assets/jupiter.jpg";
import mondImage from "../../assets/mond.jpg";

/**
 * Represents a scene to be rendered in WebGL.
 */
export class Scene {
    private readonly scenegraph: Scenegraph;
    private readonly root: SGNode;
    private readonly keyboard: KeyboardControls;
    private readonly camera: Camera;
    private readonly light: Light;

    public constructor() {
        const sonne = new Orb(139200, 7.25, 25.38);
        const sonnenOrbit = new Orbit(0, 0, 0);

        const erde = new Orb(12800, 23.45, 1);
        const erdOrbit = new Orbit(150000, 0.0, 365);

        const mond = new Orb(3476, 1.54, 27.32, false);
        const mondOrbit = new Orbit(3840 * 3, 5.145, 27.32);

        const mars = new Orb(6800, 25.19, 1.03);
        const marsOrbit = new Orbit(230000, 1.85, 687);

        const neptun = new Orb(49500, 29.58, 0.8);
        const neptunOrbit = new Orbit(4500000, 1.77, 60152);

        const uranus = new Orb(51100, 97.86, 0.75);
        const uranusOrbit = new Orbit(2800000, 0.77, 30664);

        const saturn = new Orb(120500, 26.73, 0.43);
        const saturnOrbit = new Orbit(1400000, 2.48, 10753);

        const jupiter = new Orb(143000, 3.12, 0.41);
        const jupiterOrbit = new Orbit(800000, 1.04, 4329);

        const venus = new Orb(12100, 177.36, 243);
        const venusOrbit = new Orbit(110000, 3.4, 226);

        const merkur = new Orb(4900, 0, 58.65);
        const merkurOrbit = new Orbit(60000, 7, 88);

        this.camera = new Camera(0.1, 100);
        this.keyboard = new KeyboardControls(this.camera);
        this.keyboard.translate(0, 0, 2);
        
        this.light = new Light(vec4.fromValues(0.0, 0, 0.0, 1.0), vec4.fromValues(1.0, 1.0, 1.0, 1.0), vec4.fromValues(1.0, 1.0, 1.0, 1.0), vec4.fromValues(1.0, 1.0, 1.0, 1.0));

        this.root = new SGNode();
        this.root.addChild(this.keyboard);
        this.root.addChild(this.light);
        this.root.addChild(sonnenOrbit);

        this.keyboard.addChild(this.camera);

        //const cuboid = new Cuboid(vec3.create(), 0.5, 0.5, 0.5);

        const goldMaterial = new Material(vec4.fromValues(.75, .61, .23, 1.0), vec4.fromValues(.25, .20, .07, 1.0), vec4.fromValues(.75, .61, .23, 1.0), vec4.fromValues(.63, .56, .37, 1.0), 51.2);
        sonnenOrbit.addChild(goldMaterial);
        goldMaterial.addChild(sonne);

        sonnenOrbit.addChild(erdOrbit);
        sonnenOrbit.addChild(marsOrbit);
        sonnenOrbit.addChild(jupiterOrbit);
        sonnenOrbit.addChild(merkurOrbit);
        sonnenOrbit.addChild(venusOrbit);
        sonnenOrbit.addChild(saturnOrbit);
        sonnenOrbit.addChild(uranusOrbit);
        sonnenOrbit.addChild(neptunOrbit);  

        const erdeTextur = new Texture(earthImage);
        const jadeMaterial = new Material(vec4.fromValues(0, 0, 0, 0), vec4.fromValues(.14, .22, .16, 0.9), vec4.fromValues(.54, .89, .63, 0.9), vec4.fromValues(.32, .32, .32, 0.9), 12.8);
        erdOrbit.addChild(erdeTextur);
        erdeTextur.addChild(jadeMaterial);
        jadeMaterial.addChild(erde);

        erdOrbit.addChild(mondOrbit);
        const mondTextur = new Texture(mondImage);
        const silberMaterial = new Material(vec4.fromValues(0, 0, 0, 0), vec4.fromValues(.19, .19, .19, 1.0), vec4.fromValues(.51, .51, .51, 1.0), vec4.fromValues(.51, .51, .51, 1.0), 51.2);
        mondOrbit.addChild(mondTextur);
        mondTextur.addChild(silberMaterial);
        silberMaterial.addChild(mond);
        
        const marsTextur = new Texture(marsImage);
        const poliertesBronzeMaterial = new Material(vec4.fromValues(0, 0, 0, 0), vec4.fromValues(.25, .15, .06, 1.0), vec4.fromValues(.40, .24, .10, 1.0), vec4.fromValues(.77, .46, .20, 1.0), 76.8);
        marsOrbit.addChild(marsTextur);
        marsTextur.addChild(poliertesBronzeMaterial);
        poliertesBronzeMaterial.addChild(mars);

        const jupiterTexture = new Texture(jupiterImage);
        jupiterOrbit.addChild(jupiterTexture);
        jupiterTexture.addChild(jupiter);

        const merkurTexture = new Texture(merkurImage);
        merkurOrbit.addChild(merkurTexture);
        merkurTexture.addChild(merkur);

        const venusTexture = new Texture(venusImage);
        venusOrbit.addChild(venusTexture);
        venusTexture.addChild(venus);

        const saturnTexture = new Texture(saturnImage);
        saturnOrbit.addChild(saturnTexture);
        saturnTexture.addChild(saturn);

        const uranusTexture = new Texture(uranusImage);
        uranusOrbit.addChild(uranusTexture);
        uranusTexture.addChild(uranus);

        const neptunTexture = new Texture(neptunImage);
        neptunOrbit.addChild(neptunTexture);
        neptunTexture.addChild(neptun);

        this.scenegraph = new Scenegraph(this.root);
    }
    public draw(): void {
        this.scenegraph.draw();
    }
}
