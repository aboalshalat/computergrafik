import { mat4, vec3 } from "gl-matrix";
import { SGNode } from "./sgnode";

export class Orbit extends SGNode {
    private radius: number;
    private neigung: number;
    private umlaufperiode: number;
    private orbitAchse: vec3;
    private lastUpdate: number;

    constructor(radius: number, neigung: number, umlaufperiode: number){
        super();
        this.radius = radius / 100000;
        this.neigung = neigung;
        this.umlaufperiode = umlaufperiode;
        
        this.lastUpdate = performance.now();
        
        mat4.rotateZ(this.transform, this.transform, neigung / 360 * Math.PI * 2);
        mat4.translate(this.transform, this.transform, vec3.fromValues(this.radius, 0, 0));

        this.orbitAchse = vec3.fromValues(Math.sin(-neigung / 180 * Math.PI), Math.cos(neigung / 180 * Math.PI), 0);
    }

    draw(globalTransformation: mat4){
        super.draw(globalTransformation);
        const time = performance.now();
        const delta = time - this.lastUpdate;
        const timeFactor = delta / 1000;

        if(this.umlaufperiode != 0){
            const rotation = 1 / this.umlaufperiode * timeFactor * Math.PI * 2;
            const rotationMatrix = mat4.create();

            mat4.fromRotation(rotationMatrix, rotation, this.orbitAchse);
            mat4.multiply(this.transform, rotationMatrix, this.transform);
            
            //rotate back so the orbs dont spin with the orbit
            mat4.rotateY(this.transform, this.transform, -rotation);
        }

        this.lastUpdate = time;
    }
}