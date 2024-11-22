/*
 * by Kathrin Ungru, kathrin.ungru@fh-muenster.de
 * University of Applied Sciences Münster
 */
import { SGNode } from "../2_scenegraph/sgnode";
import { gl, shaderProgram } from "../webgl2";

export class Sphere extends SGNode {
    /* 
    * Zeichne Kugel mit TRIANGLE_STRIPs
    *
    *  ... * - * - * ...
    *      |  /|  /|
    *      | / | / |
    *  ... * - * - * ...
    *      .
    *      .
    *      0   2   4
    *  ... * - * - * ...
    *      |  /|  /|
    *      | / | / |
    *  ... * - * - * ...
    *      1   3   5
    *      .
    *      .
    *  ... * - * - * ...
    *      |  /|  /|
    *      | / | / |
    *  ... * - * - * ...
    */
    private vertexData: Array<number> = [];
    private indexData: Array<number> = [];
    private vertexBuffer: WebGLBuffer; // VBO (Vertex Buffer Object)
    private indexBuffer: WebGLBuffer; // IBO (Index Buffer Object)
    private vertexPosAttribute: number;

    constructor(radius: number) {
        super();

        const latitudeBands = 100;
        const longitudeBands = 100;

        // Erzeuge Punkte, af den Breiten- (latitudeBands) und Längengraden (longitudeBands) einer Kugel
        for (let i = 0; i <= latitudeBands; i++) {
            let theta = i * Math.PI / latitudeBands;
            let sinTheta = Math.sin(theta);
            let cosTheta = Math.cos(theta);
            for (let j = 0; j <= longitudeBands; j++) {
                let phi = j * 2 * Math.PI / longitudeBands;
                let x = sinTheta * Math.sin(phi);
                let y = cosTheta;
                let z = sinTheta * Math.cos(phi);
                this.vertexData.push(radius * x);
                this.vertexData.push(radius * y);
                this.vertexData.push(radius * z);
            }
        }

        // Erzeuge Reihenfolge, in der die Punkte gezeichnet werden sollen
        for (let i = 0; i < latitudeBands; i++) {
            for (let j = 0; j < longitudeBands; j++) {
                let idx0 = (i * (longitudeBands + 1)) + j;
                let idx1 = idx0 + longitudeBands + 1;
                let idx2 = idx0 + 1;
                let idx3 = idx1 + 1;;
                this.indexData.push(idx0);
                this.indexData.push(idx1);
                this.indexData.push(idx2);
                this.indexData.push(idx3);
            }
        }

        // Location in Shader
        this.vertexPosAttribute = gl.getAttribLocation(shaderProgram, "aVertexPosition");
        gl.enableVertexAttribArray(this.vertexPosAttribute);
       
        this.initBuffers();
    }

    initBuffers() {
        this.vertexBuffer = gl.createBuffer(); 
        gl.bindBuffer(gl.ARRAY_BUFFER, this.vertexBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertexData), gl.STATIC_DRAW);

        this.indexBuffer = gl.createBuffer(); 
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.indexBuffer);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(this.indexData), gl.STATIC_DRAW);
    }

    draw() {
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.indexBuffer);
        gl.bindBuffer(gl.ARRAY_BUFFER, this.vertexBuffer);

        gl.vertexAttribPointer(this.vertexPosAttribute, 3, gl.FLOAT, false, 0, 0);
        gl.drawElements(gl.TRIANGLE_STRIP, this.indexData.length, gl.UNSIGNED_SHORT, 0);
    }
}