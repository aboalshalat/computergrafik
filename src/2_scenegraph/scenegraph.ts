import { mat4, vec4 } from "gl-matrix";
import { SGNode } from "./sgnode";
import { gl, shaderProgram } from "../webgl2";
import { MatrixStack } from "./matrixstack";
import "../3_shapes/viewport_manager";

/**
 * Represents a scenegraph that can be traversed and drawn.
 */
export class Scenegraph {
	private root: SGNode;
	private logStrings: string[] = [];

	private readonly matrixStack: MatrixStack;

    private readonly projectionMatrixUniform: WebGLUniformLocation;
	private readonly modelMatrixUniform: WebGLUniformLocation;
    private readonly viewMatrixUniform: WebGLUniformLocation;
	private readonly colorUniform: WebGLUniformLocation;

    private readonly projectionMatrix: mat4;
    private readonly modelMatrix: mat4;
	private readonly viewMatrix: mat4;

	/**
	 * Creates a new scenegraph with the given root node.
	 * @param rootNode The root node of the scenegraph.
	 */
	constructor(rootNode: SGNode) {
		this.root = rootNode;

        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);

        this.projectionMatrixUniform = gl.getUniformLocation(shaderProgram, "uProjectionMatrix");
        this.modelMatrixUniform = gl.getUniformLocation(shaderProgram, "uModelMatrix");
		this.viewMatrixUniform = gl.getUniformLocation(shaderProgram, "uViewMatrix");
		this.colorUniform = gl.getUniformLocation(shaderProgram, "uColor");

        this.projectionMatrix = mat4.create();
        this.modelMatrix = mat4.create();
		this.viewMatrix = mat4.create();

        mat4.identity(this.projectionMatrix);
        mat4.identity(this.modelMatrix);
		mat4.identity(this.viewMatrix);

		this.matrixStack = new MatrixStack();
	}

	traverse(node: SGNode): void {
		this.matrixStack.push(this.modelMatrix);

		mat4.multiply(this.modelMatrix, this.modelMatrix, node.getTransformation());
        gl.uniformMatrix4fv(this.modelMatrixUniform, false, this.modelMatrix);

		const lastColor: Float32Array = gl.getUniform(shaderProgram, this.colorUniform) as Float32Array;

		const nodeColor: vec4 = node.getColor();
		if(nodeColor != null){
			gl.uniform4f(this.colorUniform, nodeColor[0], nodeColor[1], nodeColor[2], nodeColor[3]);
		}

		node.draw();

		for (const child of node.getChildren()) {
			this.traverse(child);
		}

		gl.uniform4f(this.colorUniform, lastColor[0], lastColor[1], lastColor[2], lastColor[3]);

		mat4.copy(this.modelMatrix, this.matrixStack.pop());
	}

	/**
	 * Draws the scenegraph by traversing it and logging the traversal to the console.
	 */
	draw(): void {
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        mat4.identity(this.projectionMatrix);
        //mat4.identity(this.modelMatrix);
		mat4.identity(this.viewMatrix);

		gl.uniformMatrix4fv(this.projectionMatrixUniform, false, this.projectionMatrix);
		gl.uniformMatrix4fv(this.viewMatrixUniform, false, this.viewMatrix);
		gl.uniform4f(this.colorUniform, 0.7, 0.7, 0.7, 1.0);

		this.traverse(this.root);
	}

	/**
	 * Returns a string representation of the scenegraph.
	 * @returns A string representation of the scenegraph.
	 */
	toString(): string {
		return this.logStrings.join("");
	}
}
