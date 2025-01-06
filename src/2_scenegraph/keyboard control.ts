import { mat4, vec3 } from "gl-matrix";
import { SGNode } from "./sgnode";
import { Camera } from "../3_shapes/camera";

const zoomSteps = 5; 
const moveSteps = 0.03;
const rotateSteps = 0.03;

export class KeyboardControls extends SGNode {
    private keyCallback: (key: string) => void;
    private camera: Camera;
    private keyMap: Map<string, boolean>;

    constructor(camera: Camera = null, callback: (key : string) => void = null) {
        super();
        this.camera = camera;
        this.keyCallback = callback;
        document.addEventListener("keydown", this.keyControl.bind(this));
        document.addEventListener("keyup", this.keyControl.bind(this));
        this.keyMap = new Map;
    }

    /**
     * Handles the keydown event and logs the key code to the console.
     * @param event The KeyboardEvent object representing the keydown event.
     */
    private keyControl(event: KeyboardEvent) {
        console.log("KeyCode: " + event.key + " - " + event.type);

        this.keyMap.set(event.key, event.type == "keydown");

        if(this.keyCallback){
            this.keyCallback(event.key);
            return;
        }
    }

    draw(){
        this.keyMap.forEach((pressed, key) => {
            //console.log(": " + pressed + " " + key);

            if(pressed){
                switch(key){
                    case "ArrowLeft":
                        this.rotateY(rotateSteps);
                        break;
                    case "ArrowRight":
                        this.rotateY(-rotateSteps);
                        break;
                    case "ArrowUp":
                        this.rotateX(rotateSteps);
                        break;
                    case "ArrowDown":
                        this.rotateX(-rotateSteps);     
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
                    case "w":
                    case "W":
                        this.translate(0, 0, -moveSteps);
                        break;
                    case "s":
                    case "S":
                        this.translate(0, 0, moveSteps);
                        break;
                    case "a":
                    case "A":
                        this.translate(-moveSteps, 0, 0);
                        break;
                    case "d":
                    case "D":
                        this.translate(moveSteps, 0, 0);
                        break;
                }
            }
        });
    }
}