import { Triangle } from "./triangle";
import { Rectangle } from "./rectangle";
import { Cuboid } from "./cuboid";
import { gl, shaderProgram } from "../webgl2";
import { mat4, vec3 } from "gl-matrix";

/**
 * Represents a scene to be rendered in WebGL.
 */
export class Scene {
    /** 
     * The uniform location of the projection matrix. 
     * projection matrix is used to project the 3D scene onto a 2D screen.
    */
    private readonly pMatrixUniform: WebGLUniformLocation;

    /** 
     * The uniform location of the model view matrix.
     * model view matrix is used to transform the 3D scene objects in the 3D space.
     * WebGLUniformLocation is an opaque identifier for a WebGLProgram object. 
    */
    private readonly mvMatrixUniform: WebGLUniformLocation;

    /** The model view matrix. 
     * model view matrix is used to transform the 3D scene objects in the 3D space.
     * mat4 is a 4x4 matrix.
    */
    private readonly modelViewMatrix: mat4;

    /** The projection matrix.
     * projection matrix is used to project the 3D scene onto a 2D screen.
     * mat4 is a 4x4 matrix.
     */
    private readonly projectionMatrix: mat4;

    /** The triangle to be drawn in the scene. */
    private readonly triangle: Triangle;
    private readonly rectangle: Rectangle;
    private readonly cuboid: Cuboid;

    /**
     * Creates a new Scene object.
     */
    public constructor() {
        // set the viewport to the size of the canvas wiche is the size (500, 500)
        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
        // set the background color of the canvas
        this.pMatrixUniform = gl.getUniformLocation(shaderProgram, "uProjectionMatrix");
        this.mvMatrixUniform = gl.getUniformLocation(shaderProgram, "uModelViewMatrix");
        // create a new 4x4 matrix to transform the 3D scene objects in the 3D space
        this.modelViewMatrix = mat4.create();
        // create a new 4x4 matrix to project the 3D scene onto a 2D screen
        this.projectionMatrix = mat4.create();

        // s
        mat4.identity(this.modelViewMatrix);
        // set the projection matrix to the identity matrix 
        mat4.identity(this.projectionMatrix);

        // Zusammensetzen eines Dreieck
        // 
        const v1 = vec3.create();
        vec3.set(v1, -0.75, 0.75, 0.0);
        // 
        const v2 = vec3.create();
        vec3.set(v2, -0.75, -0.75, 0.0);
        // set the z value to 0.0
        const v3 = vec3.create();
        vec3.set(v3, 0.75, -0.75, 0.0);
        // 
        const v4 = vec3.create();
        vec3.set(v4, -0.5, -0.5, 0.5);

        this.triangle = new Triangle(v1, v2, v3);
        this.rectangle = new Rectangle(v2, 1.5, 1.5, 0, 0 ,0);
        this.cuboid = new Cuboid(v4, 1, 1, 1);
    }

    public rotateX(angle: number){
        mat4.rotateX(this.modelViewMatrix, this.modelViewMatrix, angle);
        console.log("X: ", angle);
    }

    public rotateY(angle: number){
        mat4.rotateY(this.modelViewMatrix, this.modelViewMatrix, angle);
    }

    public rotateZ(angle: number){
        mat4.rotateZ(this.modelViewMatrix, this.modelViewMatrix, angle);
    }

    /**
     * Draws the scene.
     */
    public draw(): void {
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        //mat4.identity(this.modelViewMatrix);
        //mat4.identity(this.projectionMatrix);

        gl.uniformMatrix4fv(this.pMatrixUniform, false, this.projectionMatrix);
        gl.uniformMatrix4fv(this.mvMatrixUniform, false, this.modelViewMatrix);

        //this.triangle.draw();
        this.rectangle.draw();
        //this.cuboid.draw();
        //test
    }
}
