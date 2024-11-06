import { mat4 } from "gl-matrix";
import { SGNode } from "./sgnode";
import { gl, shaderProgram } from "../webgl2";
import { MatrixStack } from "./matrixstack";

/**
 * Represents a scenegraph that can be traversed and drawn.
 */
export class Scenegraph {
	private root: SGNode;
	private logStrings: string[] = [];

	private readonly matrixStack: MatrixStack;

    private readonly pMatrixUniform: WebGLUniformLocation;
    private readonly mvMatrixUniform: WebGLUniformLocation;

    private readonly modelViewMatrix: mat4;
    private readonly projectionMatrix: mat4;

	/**
	 * Creates a new scenegraph with the given root node.
	 * @param rootNode The root node of the scenegraph.
	 */
	constructor(rootNode: SGNode) {
		this.root = rootNode;

		// set the viewport to the size of the canvas wiche is the size (500, 500)
        gl.viewport(0, 0, gl.canvas.width, gl.canvas.height);
        // set the background color of the canvas
        this.pMatrixUniform = gl.getUniformLocation(shaderProgram, "uProjectionMatrix");
        this.mvMatrixUniform = gl.getUniformLocation(shaderProgram, "uModelViewMatrix");
        // create a new 4x4 matrix to transform the 3D scene objects in the 3D space
        this.modelViewMatrix = mat4.create();
        // create a new 4x4 matrix to project the 3D scene onto a 2D screen
        this.projectionMatrix = mat4.create();

        mat4.identity(this.modelViewMatrix);
        mat4.identity(this.projectionMatrix);

		this.matrixStack = new MatrixStack();
	}

	traverse(node: SGNode): void {
		this.matrixStack.push(this.modelViewMatrix);

		mat4.multiply(this.modelViewMatrix, this.modelViewMatrix, node.getTransformation());
        gl.uniformMatrix4fv(this.mvMatrixUniform, false, this.modelViewMatrix);

		node.draw();

		for (const child of node.getChildren()) {
			this.traverse(child);
		}

		mat4.copy(this.modelViewMatrix, this.matrixStack.pop());
	}

	/**
	 * Draws the scenegraph by traversing it and logging the traversal to the console.
	 */
	draw(): void {
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        mat4.identity(this.modelViewMatrix);
        mat4.identity(this.projectionMatrix);

		gl.uniformMatrix4fv(this.pMatrixUniform, false, this.projectionMatrix);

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
