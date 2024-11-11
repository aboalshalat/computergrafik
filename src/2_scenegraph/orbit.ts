import { mat4, vec3 } from "gl-matrix";
import { SGNode } from "./sgnode";

export class Orbit extends SGNode {
    private radius: number;
    private neigung: number;
    private orbitProgress: number;
    private orbitAchse: vec3;

    constructor(radius: number, neigung: number){
        super();
        this.radius = radius;
        this.neigung = neigung;
        this.orbitProgress = 0.0;

        mat4.rotateZ(this.transform, this.transform, neigung / 360 * Math.PI * 2);
        mat4.translate(this.transform, this.transform, vec3.fromValues(this.radius, 0, 0));

        this.orbitAchse = vec3.fromValues(Math.sin(-neigung / 180 * Math.PI), Math.cos(neigung / 180 * Math.PI), 0);
    }

    draw(){
        super.draw();
        const rotationMatrix = mat4.create();
        mat4.fromRotation(rotationMatrix, 1 / this.radius / 100, this.orbitAchse);
        mat4.multiply(this.transform, rotationMatrix, this.transform);
        
        mat4.rotateY(this.transform, this.transform, - 1 / this.radius / 100);
    }
}