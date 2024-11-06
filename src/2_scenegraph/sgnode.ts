import { mat4, vec4 } from "gl-matrix";

/**
 * Represents a node in a scene graph.
 */
export class SGNode {
  private children: SGNode[];
  protected transform: mat4;
  protected color: vec4;

  constructor() {
    this.children = [];
    this.transform = mat4.create();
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

  getTransformation(): mat4 {
    return this.transform;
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
