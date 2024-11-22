import { gl } from "../webgl2";

//get html canvas from "index.html"
const canvas = document.getElementById("glCanvas") as HTMLCanvasElement;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  //update viewport to match new canvas size
  gl.viewport(0, 0, canvas.width, canvas.height);
}

//initial resize to fullscreen
resizeCanvas();

window.addEventListener("resize", resizeCanvas);