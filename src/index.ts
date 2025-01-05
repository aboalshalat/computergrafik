import { Scene } from "./2_scenegraph/scene";
import * as Stats from "stats.js";

/**
 * Represents an animated scene.
 */
class AnimatedScene {
    private stats: Stats;
    private scene: Scene;

    /**
     * Initializes a new instance of the AnimatedScene class.
     */
    constructor() {
        // Stats.js is a library that provides performance monitoring for your application.
        this.stats = new Stats();
        // showPanel(panelNumber) shows the panel with the given number. 0 is the FPS panel.
        this.stats.showPanel(0); // 0: fps, 1: ms, 2: mb, 3+: custom
        // appendChild(child) appends a node as the last child of a node.
        document.body.appendChild(this.stats.dom);
        
        this.scene = new Scene();
    }
    
    public draw() {
        this.stats.begin();
        this.scene.draw();
        this.stats.end();

        requestAnimationFrame(() => this.draw());
    }
}
// Create a new AnimatedScene object and draw the scene.
const animatedScene = new AnimatedScene();
animatedScene.draw();
