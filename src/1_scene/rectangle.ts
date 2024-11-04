import { Triangle } from "./triangle";
import { vec3 } from "gl-matrix";

export class Rectangle {
    private triangle1: Triangle;
    private triangle2: Triangle;

    constructor(private v0: vec3, private width: number, private height: number, private pitch: number, private yaw: number, private roll:number) {
        const origin: vec3 = vec3.fromValues(0, 0, 0);
        const v1: vec3 = vec3.fromValues(width, 0, 0);
        const v2: vec3 = vec3.fromValues(width, height, 0);
        const v3: vec3 = vec3.fromValues(0, height, 0);

        vec3.rotateX(v1, v1, origin, pitch);
        vec3.rotateY(v1, v1, origin, yaw);
        vec3.rotateZ(v1, v1, origin, roll);
        vec3.rotateX(v2, v2, origin, pitch);
        vec3.rotateY(v2, v2, origin, yaw);
        vec3.rotateZ(v2, v2, origin, roll);
        vec3.rotateX(v3, v3, origin, pitch);
        vec3.rotateY(v3, v3, origin, yaw);
        vec3.rotateZ(v3, v3, origin, roll);

        vec3.add(v1, v0, v1);
        vec3.add(v2, v0, v2);
        vec3.add(v3, v0, v3);

        this.triangle1 = new Triangle(v0, v1, v2);
        this.triangle2 = new Triangle(v2, v3, v0);
    }

    public draw(){
        this.triangle1.draw();
        this.triangle2.draw();
    }

}