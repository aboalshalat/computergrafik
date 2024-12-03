import { mat3, mat4, vec4 } from "gl-matrix";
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
	private readonly normalMatrixUniform: WebGLUniformLocation;

	private readonly materialEmissionUniform: WebGLUniformLocation;
	private readonly materialAmbientUniform: WebGLUniformLocation;
	private readonly materialDiffuseUniform: WebGLUniformLocation;
	private readonly materialSpecularUniform: WebGLUniformLocation;
	private readonly materialShininessUniform: WebGLUniformLocation;

    private readonly projectionMatrix: mat4;
    private readonly modelMatrix: mat4;
	private readonly viewMatrix: mat4;
	private readonly normalMatrix: mat3;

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
		this.normalMatrixUniform = gl.getUniformLocation(shaderProgram, "uNormalMatrix");

		this.materialEmissionUniform = gl.getUniformLocation(shaderProgram, "uMaterialEmission");
		this.materialAmbientUniform = gl.getUniformLocation(shaderProgram, "uMaterialAmbient");
		this.materialDiffuseUniform = gl.getUniformLocation(shaderProgram, "uMaterialDiffuse");
		this.materialSpecularUniform = gl.getUniformLocation(shaderProgram, "uMaterialSpecular");
		this.materialShininessUniform = gl.getUniformLocation(shaderProgram, "uMaterialShininess");

        this.projectionMatrix = mat4.create();
        this.modelMatrix = mat4.create();
		this.viewMatrix = mat4.create();
		this.normalMatrix = mat3.create();

		this.matrixStack = new MatrixStack();
	}

	traverse(node: SGNode): void {
		this.matrixStack.push(this.modelMatrix);

		mat4.multiply(this.modelMatrix, this.modelMatrix, node.getTransformation());
        gl.uniformMatrix4fv(this.modelMatrixUniform, false, this.modelMatrix);

		const viewMatrixValues = gl.getUniform(shaderProgram, this.viewMatrixUniform) as Float32Array;
		mat4.set(this.viewMatrix, viewMatrixValues[0], viewMatrixValues[1], viewMatrixValues[2], viewMatrixValues[3],
			viewMatrixValues[4], viewMatrixValues[5], viewMatrixValues[6], viewMatrixValues[7],
			viewMatrixValues[8], viewMatrixValues[9], viewMatrixValues[10], viewMatrixValues[11],
			viewMatrixValues[12], viewMatrixValues[13], viewMatrixValues[14], viewMatrixValues[15]);

		mat3.fromMat4(this.normalMatrix, mat4.multiply(mat4.create(), this.viewMatrix, this.modelMatrix));
		mat3.invert(this.normalMatrix, this.normalMatrix);
		mat3.transpose(this.normalMatrix, this.normalMatrix);

		gl.uniformMatrix3fv(this.normalMatrixUniform, false, this.normalMatrix);

		const materialEmission = node.getMaterialEmission();
		const materialAmbient = node.getMaterialAmbient();
		const materialDiffuse = node.getMaterialDiffuse();
		const materialSpecular = node.getMaterialSpecular();
		const materialShininess = node.getMaterialShininess();

		gl.uniform4fv(this.materialEmissionUniform, materialEmission);
		gl.uniform4fv(this.materialAmbientUniform, materialAmbient);
		gl.uniform4fv(this.materialDiffuseUniform, materialDiffuse);
		gl.uniform4fv(this.materialSpecularUniform, materialSpecular);
		gl.uniform1f(this.materialShininessUniform, materialShininess);

		node.draw();

		for (const child of node.getChildren()) {
			this.traverse(child);
		}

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
