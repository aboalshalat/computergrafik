import { mat4, vec3, vec4 } from "gl-matrix";
import { Cuboid } from "../1_scene/cuboid";
import { SGNode } from "./sgnode";
import { Sphere } from "../3_shapes/sphere";

export class Orb extends SGNode {
    private durchmesser: number;
    private neigung: number;
    private rotationsPeriode: number;
    private lastUpdate: number;
    private readonly sphere: Sphere;
    private readonly cuboid: Cuboid;

    constructor(durchmesser: number, neiung: number, rotationsPeridode: number, spherical = true){
        super();
        this.durchmesser = durchmesser / 100000;
        this.neigung = neiung;
        this.rotationsPeriode = rotationsPeridode;

        this.lastUpdate = performance.now();
        this.sphere = new Sphere(this.durchmesser / 2);
        this.cuboid = new Cuboid(vec3.fromValues(0, 0, 0), this.durchmesser, this.durchmesser, this.durchmesser);

        this.addChild(spherical ? this.sphere : this.cuboid);

        this.rotateZ(this.neigung / 360 * 2 * Math.PI);
    }

    public draw(globalTransformation: mat4): void {
        super.draw(globalTransformation);
        const time = performance.now();
        const delta = time - this.lastUpdate;
        const timeFactor = delta / 1000;

        if(this.rotationsPeriode != 0){
            const rotation = 1 / this.rotationsPeriode * timeFactor * Math.PI * 2;
            
            this.sphere.rotateY(rotation);
            this.cuboid.rotateY(rotation);
        }
        
        this.lastUpdate = time;
    }
}