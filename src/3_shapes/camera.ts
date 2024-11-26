import { mat4 } from "gl-matrix";
import { SGNode } from "../2_scenegraph/sgnode";
import { gl, shaderProgram } from "../webgl2";
import { KeyboardControls } from "../2_scenegraph/keyboard control";

export class Camera extends SGNode {
    private near: number;
    private far: number;
    private fov: number;

    private readonly projectionMatrixUniform: WebGLUniformLocation;
    private readonly viewMatrixUniform: WebGLUniformLocation;

    private readonly projectionMatrix: mat4;
	private readonly viewMatrix: mat4;

    constructor(near: number, far: number, fov: number = Math.PI / 3){
        super();
        this.near = near;
        this.far = far;
        this.fov = fov;
        
        this.projectionMatrixUniform = gl.getUniformLocation(shaderProgram, "uProjectionMatrix");
		this.viewMatrixUniform = gl.getUniformLocation(shaderProgram, "uViewMatrix");

        this.projectionMatrix = mat4.create();
        this.viewMatrix = mat4.create();

        mat4.perspective(this.projectionMatrix, this.fov, window.innerWidth / window.innerHeight, this.near, this.far);
        mat4.invert(this.viewMatrix, this.getTransformation());
    }

    zoom(delta: number){
        this.fov = Math.max(Math.min(this.fov - delta / 100, Math.PI), 0);
        
        mat4.perspective(this.projectionMatrix, this.fov, window.innerWidth / window.innerHeight, this.near, this.far);
    }

    draw(){
        mat4.invert(this.viewMatrix, this.getTransformation());
        this.zoom(0);

        gl.uniformMatrix4fv(this.projectionMatrixUniform, false, this.projectionMatrix);
        gl.uniformMatrix4fv(this.viewMatrixUniform, false, this.viewMatrix);
    }
}