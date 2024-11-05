import { Orb } from "./orb";
import { gl, shaderProgram } from "../webgl2";
import { Scenegraph } from "./scenegraph";
import { Cuboid } from "../1_scene/cuboid";
import { vec3 } from "gl-matrix";

/**
 * Represents a scene to be rendered in WebGL.
 */
export class Scene {
    private readonly scenegraph: Scenegraph;
    private readonly sonne: Orb;
    private readonly erde: Orb;
    private readonly mond: Orb;
    private readonly mars: Orb;
    private readonly cube: Cuboid;

    public constructor() {
        this.sonne = new Orb(1392000, 7.25, 0, 0);
        this.erde = new Orb(12800, 23.45, 150, 0);
        this.mond = new Orb(3476, 1.54, 0.384, 5.145);
        this.mars = new Orb(6800, 25.19, 230, 1.85);

        this.sonne.addChild(this.mars);
        this.sonne.addChild(this.erde);
        this.erde.addChild(this.mond);

        this.cube = new Cuboid(vec3.create(), 1, 1, 1);

        this.scenegraph = new Scenegraph(this.cube);
    }
    public draw(): void {
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

        //mat4.identity(this.modelViewMatrix);
        //mat4.identity(this.projectionMatrix);

        //gl.uniformMatrix4fv(this.pMatrixUniform, false, this.projectionMatrix);
        //gl.uniformMatrix4fv(this.mvMatrixUniform, false, this.modelViewMatrix);

        this.scenegraph.draw();
    }
}
