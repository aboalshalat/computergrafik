/**
 * Represents a keyboard controller that listens to keydown events.
 */
export class Keyboard {
    
    private keyCallback : (key: string) => void;

    constructor(callback : (key : string) => void) {
        this.keyCallback = callback;
        document.addEventListener("keydown", this.keyControl.bind(this));
    }

    /**
     * Handles the keydown event and logs the key code to the console.
     * @param event The KeyboardEvent object representing the keydown event.
     */
    private keyControl(event: KeyboardEvent) {
        console.log("KeyCode: " + event.key);
        this.keyCallback(event.key);
    }
}
