import { mat4, vec3, vec4 } from "gl-matrix";
import { Cuboid } from "../1_scene/cuboid";
import { SGNode } from "./sgnode";
import { Sphere } from "./sphere";

export class Orb extends SGNode {
    private durchmesser: number;
    private neigung: number;
    private readonly sphere: Cuboid;

    constructor(durchmesser: number, neiung: number){
        super();
        this.durchmesser = durchmesser;
        this.neigung = neiung;
        this.sphere = new Cuboid(vec3.fromValues(0, 0, 0), durchmesser, durchmesser, durchmesser);

        this.addChild(this.sphere);

        mat4.rotateZ(this.sphere.transform, this.sphere.transform, this.neigung / 360 * 2 * Math.PI);
    }

    public draw(): void {
        super.draw();
    }
}