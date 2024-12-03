import { vec3 } from "gl-matrix";
import { gl, shaderProgram } from "../webgl2";

/**
 * Represents a triangle in 3D space.
 */
export class Triangle {
    private vertices: number[];
    private normal: vec3;
    private vertexPosBuffer: WebGLBuffer;
    private normalBuffer: WebGLBuffer;
    private vertexPosAttribute: number;
    private normalAttribute: number;

    /**
     * Creates a new Triangle object.
     * @param v1 The first vertex of the triangle.
     * @param v2 The second vertex of the triangle.
     * @param v3 The third vertex of the triangle.
     */
    constructor(private v1: vec3, private v2: vec3, private v3: vec3) {
        this.vertices = [
            // X, Y, Z coordinates for each vertex (corners of the triangle) on 3D space 
            v1[0], v1[1], v1[2],
            v2[0], v2[1], v2[2],
            v3[0], v3[1], v3[2]
        ];
        // Get the location of the vertex position attribute in the shader program
        // gl is the WebGL2 rendering context
        this.vertexPosAttribute = gl.getAttribLocation(shaderProgram, "aVertexPosition");
        this.normalAttribute = gl.getAttribLocation(shaderProgram, "aNormalVec");
        // Enable the vertex position attribute to be used in the shader program
        gl.enableVertexAttribArray(this.vertexPosAttribute);
        gl.enableVertexAttribArray(this.normalAttribute);
        // Initialize the buffer that will hold the vertex position data    
        this.normal = vec3.create();
        this.initBuffers();
    }

    /**
     * Initializes the buffers for the triangle object to be drawn. 
     * and binds the vertex position buffer.
     * with this.vertices data and the vertex position attribute. 
     * will the object be always drawing in the same place (or cannot be moved).
     */
    private initBuffers() {
        this.vertexPosBuffer = gl.createBuffer();

        // gl.ARRAY_BUFFER Buffer containing vertex attributes, 
        // such as vertex coordinates, texture coordinate data, or vertex color data. 
        gl.bindBuffer(gl.ARRAY_BUFFER, this.vertexPosBuffer);

        // Float32Array An array of 32-bit floating point values.
        // gl.STATIC_DRAW The data store contents will be modified once and used many times.
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(this.vertices), gl.STATIC_DRAW);


        this.normalBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, this.normalBuffer);

        const edge1 = vec3.create();
        const edge2 = vec3.create();

        vec3.subtract(edge1, this.v2, this.v1);
        vec3.subtract(edge2, this.v3, this.v1);
        vec3.cross(this.normal, edge1, edge2);
        vec3.normalize(this.normal, this.normal);

        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
            this.normal[0], this.normal[1], this.normal[2],
            this.normal[0], this.normal[1], this.normal[2],
            this.normal[0], this.normal[1], this.normal[2]
        ]), gl.STATIC_DRAW);
    }

    /**
     * Draws the triangle object in the scene. 
     * It binds the vertex position buffer and sets the vertex position attribute.
     */
    public draw() {
        gl.bindBuffer(gl.ARRAY_BUFFER, this.vertexPosBuffer);
        
        // vertexAttribPointer(index, size, type, normalized, stride, offset)
        // gl.FLOAT: 32-bit IEEE floating point number
        // false: values should not be normalized
        // 0: no extra data between each position
        // 0: start at the beginning of the buffer
        gl.vertexAttribPointer(this.vertexPosAttribute, 3, gl.FLOAT, false, 0, 0);


        gl.bindBuffer(gl.ARRAY_BUFFER, this.normalBuffer);
        gl.vertexAttribPointer(this.normalAttribute, 3, gl.FLOAT, false, 0, 0);
        
        // gl.drawArrays(mode, first, count)
        // mode can be POINTS, LINES, LINE_STRIP, LINE_LOOP, TRIANGLES, TRIANGLE_STRIP, TRIANGLE_FAN
        // gl.TRIANGLES: Draws a sequence of triangles (three-sided polygons) 
        // using vertices v0, v1, v2, then v3, v4, v5, and so on.
        // 0: start at the beginning of the buffer
        // 3: draw 3 vertices
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
}
