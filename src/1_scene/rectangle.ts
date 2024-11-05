import { Triangle } from "./triangle";
import { vec3 } from "gl-matrix";

export class Rectangle {
    private triangle1: Triangle;
    private triangle2: Triangle;

    constructor(private v0: vec3, private v1: vec3, private v2: vec3) {
        const v3 = vec3.create();
        vec3.add(v3, v0, v2);
        vec3.sub(v3, v3, v1);

        this.triangle1 = new Triangle(v0, v1, v2);
        this.triangle2 = new Triangle(v2, v3, v0);
    }

    public draw(){
        this.triangle1.draw();
        this.triangle2.draw();
    }

}