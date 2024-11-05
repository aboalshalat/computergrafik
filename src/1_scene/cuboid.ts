import { SGNode } from "../2_scenegraph/sgnode";
import { Rectangle } from "./rectangle";
import { vec3 } from "gl-matrix";

export class Cuboid extends SGNode {
    private rect1: Rectangle;
    private rect2: Rectangle;
    private rect3: Rectangle;
    private rect4: Rectangle;
    private rect5: Rectangle;
    private rect6: Rectangle;

    private vertices: vec3[];

    constructor(private origin: vec3, private width: number, private height: number, private depth:number){
        super();
        const widthVec: vec3 = vec3.fromValues(width, 0, 0);
        const heightVec: vec3 = vec3.fromValues(0, height, 0);
        const depthVec: vec3 = vec3.fromValues(0, 0, -depth);
        const originDelta: vec3 = vec3.fromValues(-width/2, -height/2, depth/2);

        const v0: vec3 = vec3.clone(origin);
        vec3.add(v0, v0, originDelta);

        const v1: vec3 = vec3.create();
        vec3.add(v1, v0, widthVec);

        const v2: vec3 = vec3.create();
        vec3.add(v2, v1, heightVec);

        const v3: vec3 = vec3.create();
        vec3.add(v3, v0, heightVec);

        const v4: vec3 = vec3.create();
        vec3.add(v4, v0, depthVec);

        const v5: vec3 = vec3.create();
        vec3.add(v5, v4, heightVec);

        const v6: vec3 = vec3.create();
        vec3.add(v6, v5, widthVec);

        const v7: vec3 = vec3.create();
        vec3.add(v7, v4, widthVec);

        this.rect1 = new Rectangle(v0, v1, v2);
        this.rect2 = new Rectangle(v1, v7, v6);
        this.rect3 = new Rectangle(v4, v5, v6);
        this.rect4 = new Rectangle(v4, v0, v3);
        this.rect5 = new Rectangle(v3, v2, v6);
        this.rect6 = new Rectangle(v0, v4, v7);
    }

    public draw(){
        this.rect1.draw();
        this.rect2.draw();
        this.rect3.draw();
        this.rect4.draw();
        this.rect5.draw();
        this.rect6.draw();
    }
}