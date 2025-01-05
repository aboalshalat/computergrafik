/*
 * by Kathrin Ungru, kathrin.ungru@fh-muenster.de
 * University of Applied Sciences Münster
 */
import { vec3 } from "gl-matrix";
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
    private normalData: Array<number> = [];
    private textureCordData: Array<number> = [];
    private vertexBuffer: WebGLBuffer; // VBO (Vertex Buffer Object)
    private indexBuffer: WebGLBuffer; // IBO (Index Buffer Object)
    private normalVecBuffer: WebGLBuffer;
    private textureCordBuffer: WebGLBuffer;
    private vertexPosAttribute: number;
    private normalVecAttribute: number;
    private textureCordAttribute: number;

    constructor(radius: number) {
        super();

        const latitudeBands = 100;
        const longitudeBands = 100;

        // Erzeuge Punkte, af den Breiten- (latitudeBands) und Längengraden (longitudeBands) einer Kugel
        for (let i = 0; i <= latitudeBands; i++) {
            const theta = i * Math.PI / latitudeBands;
            const sinTheta = Math.sin(theta);
            const cosTheta = Math.cos(theta);
            for (let j = 0; j <= longitudeBands; j++) {
                const phi = j * 2 * Math.PI / longitudeBands;
                const x = sinTheta * Math.sin(phi);
                const y = cosTheta;
                const z = sinTheta * Math.cos(phi);
                this.vertexData.push(radius * x);
                this.vertexData.push(radius * y);
                this.vertexData.push(radius * z);

                this.normalData.push(x);
                this.normalData.push(y);
                this.normalData.push(z);

                this.textureCordData.push(phi / 2 / Math.PI);
                this.textureCordData.push(theta / Math.PI);
            }
        }

        // Erzeuge Reihenfolge, in der die Punkte gezeichnet werden sollen
        for (let i = 0; i < latitudeBands; i++) {
            for (let j = 0; j < longitudeBands; j++) {
                const idx0 = (i * (longitudeBands + 1)) + j;
                const idx1 = idx0 + longitudeBands + 1;
                const idx2 = idx0 + 1;
                const idx3 = idx1 + 1;
                this.indexData.push(idx0);
                this.indexData.push(idx1);
                this.indexData.push(idx2);
                this.indexData.push(idx3);
            }
        }

        // Location in Shader
        this.vertexPosAttribute = gl.getAttribLocation(shaderProgram, "aVertexPosition");
        gl.enableVertexAttribArray(this.vertexPosAttribute);

        this.normalVecAttribute = gl.getAttribLocation(shaderProgram, "aNormalVec");
        gl.enableVertexAttribArray(this.normalVecAttribute);

        this.textureCordAttribute = gl.getAttribLocation(shaderProgram, "aTextureCord");
        gl.enableVertexAttribArray(this.textureCordAttribute);
       
        this.initBuffers();
    }

    initBuffers() {
        this.vertexBuffer = gl.createBuffer(); 
        gl.bindBuffer(gl.ARRAY_BUFFER, this.vertexBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertexData), gl.STATIC_DRAW);

        this.indexBuffer = gl.createBuffer(); 
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.indexBuffer);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(this.indexData), gl.STATIC_DRAW);

        this.normalVecBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, this.normalVecBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.normalData), gl.STATIC_DRAW);

        this.textureCordBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, this.textureCordBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.textureCordData), gl.STATIC_DRAW);

    }

    draw() {
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, this.indexBuffer);

        gl.bindBuffer(gl.ARRAY_BUFFER, this.vertexBuffer);
        gl.vertexAttribPointer(this.vertexPosAttribute, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, this.normalVecBuffer);
        gl.vertexAttribPointer(this.normalVecAttribute, 3, gl.FLOAT, false, 0, 0);

        gl.bindBuffer(gl.ARRAY_BUFFER, this.textureCordBuffer);
        gl.vertexAttribPointer(this.textureCordAttribute, 2, gl.FLOAT, false, 0, 0);

        gl.drawElements(gl.TRIANGLE_STRIP, this.indexData.length, gl.UNSIGNED_SHORT, 0);
    }
}