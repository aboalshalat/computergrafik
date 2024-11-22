import { mat4, vec3 } from "gl-matrix";
import { SGNode } from "./sgnode";
import { Camera } from "../3_shapes/camera";

const zoomSteps = 5; 

export class KeyboardControls extends SGNode {
    private keyCallback: (key: string) => void;
    private camera: Camera;

    constructor(camera: Camera = null, callback: (key : string) => void = null) {
        super();
        this.camera = camera;
        this.keyCallback = callback;
        document.addEventListener("keydown", this.keyControl.bind(this));
    }

    /**
     * Handles the keydown event and logs the key code to the console.
     * @param event The KeyboardEvent object representing the keydown event.
     */
    private keyControl(event: KeyboardEvent) {
        console.log("KeyCode: " + event.key);

        if(this.keyCallback){
            this.keyCallback(event.key);
            return;
        }
        
        const rotation: mat4 = mat4.create();
        switch(event.key){
            case "ArrowLeft":
                mat4.fromRotation(rotation, -0.1, vec3.fromValues(0, 1, 0));
                mat4.multiply(this.transform, this.transform, rotation);
                break;
            case "ArrowRight":
                mat4.fromRotation(rotation, 0.1, vec3.fromValues(0, 1, 0));
                mat4.multiply(this.transform, this.transform, rotation);
                break;
            case "ArrowUp":
                mat4.fromRotation(rotation, -0.1, vec3.fromValues(1, 0, 0));
                mat4.multiply(this.transform, this.transform, rotation);
                break;
            case "ArrowDown":
                mat4.fromRotation(rotation, 0.1, vec3.fromValues(1, 0, 0));
                mat4.multiply(this.transform, this.transform, rotation);
                break;
            case "+":
                if(this.camera){
                    this.camera.zoom(zoomSteps);
                }
                break;
            case "-":
                if(this.camera){
                    this.camera.zoom(-zoomSteps);
                }
                break;
        }
    }
}