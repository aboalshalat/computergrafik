import { SGNode } from "./sgnode";

/**
 * Represents a scenegraph that can be traversed and drawn.
 */
export class Scenegraph {
	private root: SGNode;
	private logStrings: string[] = [];

	/**
	 * Creates a new scenegraph with the given root node.
	 * @param rootNode The root node of the scenegraph.
	 */
	constructor(rootNode: SGNode) {
		this.root = rootNode;
	}

	/**
	 * Traverses the given node and its children, logging the traversal to the logStrings array.
	 * @param node The node to traverse.
	 */
	traverse(node: SGNode): void {

		this.logStrings.push("{");
		
		const traverse: string = node.draw()+ ",";

		this.logStrings.push(traverse);

		this.logStrings.push("[");

		for (const child of node.getChildren()) {
			this.traverse(child);
		}

		this.logStrings.push("]");

		this.logStrings.push("}");
	}

	/**
	 * Draws the scenegraph by traversing it and logging the traversal to the console.
	 */
	draw(): void {
		this.logStrings = [];

		console.log("Zeichne Szenegraph:");
		console.log("Bspl: {Knoten,[{Kind,[]}]}");

		this.traverse(this.root);

		console.log(this.toString());
		console.log("Zeichnen des Szenegraphen abgeschlossen.");
	}

	/**
	 * Returns a string representation of the scenegraph.
	 * @returns A string representation of the scenegraph.
	 */
	toString(): string {
		return this.logStrings.join("");
	}
}
