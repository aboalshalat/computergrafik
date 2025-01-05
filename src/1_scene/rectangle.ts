import { gl, shaderProgram } from "../webgl2";
import { Triangle } from "./triangle";
import { vec3 } from "gl-matrix";

export class Rectangle {
    private triangle1: Triangle;
    private triangle2: Triangle;
    private textureCordBuffer: WebGLBuffer;
    private textureCordAttribute: number;

    constructor(private v0: vec3, private v1: vec3, private v2: vec3) {
        const v3 = vec3.create();
        vec3.add(v3, v0, v2);
        vec3.sub(v3, v3, v1);

        this.triangle1 = new Triangle(v0, v1, v2);
        this.triangle2 = new Triangle(v2, v3, v0);

        this.textureCordAttribute = gl.getAttribLocation(shaderProgram, "aTextureCord");
        gl.enableVertexAttribArray(this.textureCordAttribute);

        this.textureCordBuffer = gl.createBuffer();
    }

    public draw(){
        gl.bindBuffer(gl.ARRAY_BUFFER, this.textureCordBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([1.0, 1.0, 0.0, 1.0, 0.0, 0.0]), gl.STATIC_DRAW);
        gl.vertexAttribPointer(this.textureCordAttribute, 2, gl.FLOAT, false, 0, 0);

        this.triangle1.draw();
        
        gl.bindBuffer(gl.ARRAY_BUFFER, this.textureCordBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0.0, 0.0, 1.0, 0.0, 1.0, 1.0]), gl.STATIC_DRAW);
        gl.vertexAttribPointer(this.textureCordAttribute, 2, gl.FLOAT, false, 0, 0);

        this.triangle2.draw();
    }

}