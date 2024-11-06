import { gl, shaderProgram } from "../webgl2";
import { SGNode } from "./sgnode";

export class Sphere extends SGNode {
    private vertices: Float32Array;
    private vertexPosBuffer: WebGLBuffer;
    private vertexPosAttribute: number;
    
    constructor(radius: number, latBands: number, longBands: number) {
        super();
        this.vertices = this.createSphereVertices(radius, latBands, longBands);

        // Get the location of the vertex position attribute in the shader program
        // gl is the WebGL2 rendering context
        this.vertexPosAttribute = gl.getAttribLocation(shaderProgram, "aVertexPosition");
        // Enable the vertex position attribute to be used in the shader program
        gl.enableVertexAttribArray(this.vertexPosAttribute);
        // Initialize the buffer that will hold the vertex position data    
        this.initBuffers();
    }

    private initBuffers() {
        this.vertexPosBuffer = gl.createBuffer();
        // gl.ARRAY_BUFFER Buffer containing vertex attributes, 
        // such as vertex coordinates, texture coordinate data, or vertex color data. 
        gl.bindBuffer(gl.ARRAY_BUFFER, this.vertexPosBuffer);
        // Float32Array An array of 32-bit floating point values.
        // gl.STATIC_DRAW The data store contents will be modified once and used many times.
        gl.bufferData(gl.ARRAY_BUFFER, this.vertices, gl.STATIC_DRAW);
    }
  
    createSphereVertices(radius: number, latBands: number, longBands: number) {
        const vertices = [];
        const indices = [];
        for (let lat = 0; lat <= latBands; ++lat) {
          const theta = (lat * Math.PI) / latBands;
          const sinTheta = Math.sin(theta);
          const cosTheta = Math.cos(theta);
          for (let lon = 0; lon <= longBands; ++lon) {
            const phi = (lon * 2 * Math.PI) / longBands;
            const sinPhi = Math.sin(phi);
            const cosPhi = Math.cos(phi);
            const x = cosPhi * sinTheta;
            const y = cosTheta;
            const z = sinPhi * sinTheta;
            vertices.push(radius * x, radius * y, radius * z);
          }
        }
        for (let lat = 0; lat < latBands; ++lat) {
          for (let lon = 0; lon <= longBands; ++lon) {
            const first = lat * (longBands + 1) + lon;
            const second = first + longBands + 1;
            indices.push(first, second);
          }
        }
        const vertexArray = new Float32Array(indices.length * 3);
        for (let i = 0; i < indices.length; ++i) {
          const idx = indices[i];
          vertexArray[i * 3] = vertices[idx * 3];
          vertexArray[i * 3 + 1] = vertices[idx * 3 + 1];
          vertexArray[i * 3 + 2] = vertices[idx * 3 + 2];
        }
        return vertexArray;
      }
      

    draw(): void {
        gl.bindBuffer(gl.ARRAY_BUFFER, this.vertexPosBuffer);
        gl.vertexAttribPointer(this.vertexPosAttribute, 3, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, this.vertices.length / 3);
    }
}
  