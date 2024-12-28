// https://developer.mozilla.org/en-US/docs/Web/Guide/API/Gamepad
export class GameController {

    connected: Boolean;
    gp: {
        controller: Gamepad,
        connected: Boolean,
        connecthandler: (gamepad: Gamepad) => void,
        disconnecthandler: (gamepad: Gamepad) => void;
    }
    constructor() {
        this.registerEvents();
    }

    private registerEvents() {
        window.addEventListener("gamepadconnected", function (e: GamepadEvent) { gp.connecthandler(e.gamepad); });
        window.addEventListener("gamepaddisconnected", function (e: GamepadEvent) { gp.disconnecthandler(e.gamepad); });
        var gp = {
            connected: this.connected,
            controller: new Gamepad(),
            connecthandler: function (gamepad: Gamepad) {
                console.log("Gamepad connected at index %d: %s. %d buttons, %d axes.",
                    gamepad.index, gamepad.id, gamepad.buttons.length, gamepad.axes.length);
                gp.controller = gamepad;
            },
            disconnecthandler: function (gamepad: Gamepad) {
                if (this.controller.index == gamepad.index) {
                    console.log("Gamepad disconnected from index %d: %s", gamepad.index, gamepad.id);
                    delete gp.controller;
                }
            }
        };
        this.gp = gp;


    }

    private isConnected() {
        return this.gp.controller.connected;
    }

    private buttonAction(buttonidx: number) {
        // Beispielcode
        console.log("Button pressed:", buttonidx);

        /**
         Hier Code einfügen
        **/
    }

    private axesAction(axes: ReadonlyArray<number>) {
        // Beispielcode zum auslesen der Werte von Stick 3
        if (Number(axes[3].toFixed(3)) > 0.1 || Number(axes[3].toFixed(3)) < -0.1) {

            console.log("Axis 3:", axes[3].toFixed(3));

        }

        /**
         Hier Code einfügen
        **/
    }

    // updateStatus() wird vor jedem Zeichnen der Szene aufgerufen
    public updateStatus() {

        if (!this.isConnected())
            return;

        let controller = this.gp.controller;

        controller.buttons.forEach((button: GamepadButton, buttonidx: number) => {
            let val = button;
            let pressed = false;
            let value = 0;
            if (typeof (val) == "object") {
                pressed = val.pressed;
                value = val.value;
            }

            if (pressed) {
                this.buttonAction(buttonidx);
            }
        })


        for (let i = 0; i < controller.buttons.length; i++) {

        }

        this.axesAction(controller.axes);
    }
}

