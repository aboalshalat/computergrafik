import { vec3 } from "gl-matrix";
import { Cuboid } from "../1_scene/cuboid";
import { Component } from "./component";
import { SGNode } from "./sgnode";

export class Orb extends SGNode {
    private durchmesser: number;
    private neigung: number;
    private orbitRadius: number;
    private orbitNeigung: number;

    constructor(durchmesser: number, neiung: number, orbitRadius: number, orbitNeigung: number){
        super();
        this.durchmesser = durchmesser;
        this.neigung = neiung;
        this.orbitRadius = orbitRadius;
        this.orbitNeigung = orbitNeigung;
        this.addChild(new Cuboid(vec3.create(), durchmesser, durchmesser, durchmesser));
    }

    public draw(): void {
        super.draw();
        //return super.draw() + `Durchmesser: ${this.durchmesser}, Neigung: ${this.neigung}, Orbit-Radius: ${this.orbitRadius}, Orbit-Neigung: ${this.orbitNeigung}`;
    }
}