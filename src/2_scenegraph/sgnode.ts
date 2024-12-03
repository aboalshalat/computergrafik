import { mat4, ReadonlyMat4, vec3, vec4 } from "gl-matrix";

/**
 * Represents a node in a scene graph.
 */
export class SGNode {
  private children: SGNode[];
  protected transform: mat4;
  protected color: vec4;

  private materialEmission: vec4;
  private materialAmbient: vec4;
  private materialDiffuse: vec4;
  private materialSpecular: vec4;
  private materialShininess: number;

  constructor(materialEmission: vec4 = vec4.fromValues(1.0, 1.0, 1.0, 1.0), materialAmbient: vec4 = vec4.fromValues(1.0, 1.0, 1.0, 1.0), 
              materialDiffuse: vec4 = vec4.fromValues(1.0, 1.0, 1.0, 1.0), materialSpecular: vec4 = vec4.fromValues(1.0, 1.0, 1.0, 1.0), materialShininess = 1.0) {
    this.children = [];
    this.transform = mat4.create();

    this.materialEmission = materialEmission;
    this.materialAmbient = materialAmbient;
    this.materialDiffuse = materialDiffuse;
    this.materialSpecular = materialSpecular;
    this.materialShininess = materialShininess;
  }

  getMaterialEmission(): vec4 {
    return this.materialEmission;
  }
  getMaterialAmbient(): vec4 {
    return this.materialAmbient;
  }
  getMaterialDiffuse(): vec4 {
    return this.materialDiffuse;
  }
  getMaterialSpecular(): vec4 {
    return this.materialSpecular;
  }
  getMaterialShininess(): number {
    return this.materialShininess;
  }

  rotateX(rotation: number): void{
    mat4.rotateX(this.transform, this.transform, rotation);
  }

  rotateY(rotation: number): void{
    mat4.rotateY(this.transform, this.transform, rotation);
  }

  rotateZ(rotation: number): void{
    mat4.rotateZ(this.transform, this.transform, rotation);
  }

  translate(x: number, y: number, z: number){
    mat4.translate(this.transform, this.transform, vec3.fromValues(x, y, z));
  }

  getColor(): vec4 {
    return this.color;
  }

  setColor(color: vec4): void{
    this.color = color;
  }

  setTransformation(tranform: mat4): void {
    mat4.copy(this.transform, tranform);
  }

  getTransformation(): ReadonlyMat4 {
    return mat4.clone(this.transform);
  }

  /**
   * Returns the children of this node.
   * @returns An array of SGNode objects.
   */
  getChildren(): SGNode[] {
    return this.children;
  }

  /**
   * Adds a child node to this node.
   * @param node The child node to add.
   */
  addChild(node: SGNode): void {
    this.children.push(node);
  }

  /**
   * Removes a child node from this node.
   * @param node The child node to remove.
   */
  removeChild(node: SGNode): void {
    const index = this.children.indexOf(node);
    if (index !== -1) {
      this.children.splice(index, 1);
    }
  }

  /**
   * Removes all child nodes from this node.
   */
  removeAllChildren(): void {
    this.children = [];
  }

  /**
   * Draws this node and its children.
  */
  draw(): void {
  }
}
