import { mat4, vec3, vec4 } from "gl-matrix";
import { Cuboid } from "../1_scene/cuboid";
import { SGNode } from "./sgnode";
import { Sphere } from "./sphere";

export class Orb extends SGNode {
    private durchmesser: number;
    private neigung: number;
    private orbitRadius: number;
    private orbitNeigung: number;
    private readonly sphere: Sphere;

    constructor(durchmesser: number, neiung: number, orbitRadius: number, orbitNeigung: number){
        super();
        this.durchmesser = durchmesser;
        this.neigung = neiung;
        this.orbitRadius = orbitRadius;
        this.orbitNeigung = orbitNeigung;
        this.sphere = new Sphere(durchmesser, 100, 100);

        mat4.translate(this.transform, this.transform, vec3.fromValues(this.orbitRadius, 0, 0));

        this.addChild(this.sphere);
    }

    public draw(): void {
        super.draw();
        
        if(this.orbitRadius != 0){
            const rotation = mat4.create();
            mat4.fromRotation(rotation, 1.0 / (this.orbitRadius * 60.0), vec3.fromValues(0, 0, 1));
            mat4.multiply(this.transform, rotation, this.transform);
        }
    }
}