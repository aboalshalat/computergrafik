#version 300 es

/**
 * This is a dummy vertex shader that takes in a vertex position attribute and applies
 * a model view matrix and a projection matrix to it to calculate the final position of the vertex.
 * 
 * @param aVertexPosition The position of the vertex in 3D space.
 * @param uModelViewMatrix The model view matrix used to transform the vertex position.
 * @param uProjectionMatrix The projection matrix used to project the vertex onto the screen.
 * 
 * @return The final position of the vertex after applying the model view and projection matrices.
 */

 /*
  out vec3 fragmentPostition;  The position of the vertex in 3D space.
  in vec3 aVertexPosition;  The position of the vertex in 3D space.
  in is used to pass data from the previous stage wech is the vertex shader aVertexPosition.
  out is used to pass data from the current stage to the next stage which is the fragment shader fragmentPostition.

  uniform mat4 uModelViewMatrix; The model view matrix used to transform the vertex position to camera space.
  uniform mat4 uProjectionMatrix;  The projection matrix used to project the vertex onto the screen.
 */


in vec3 aVertexPosition;
out vec4 fragmentPostition;
// wird verwendet, um die Position des Vertex zu transformieren wahrend (Drehung und Skalirugn)
// es sind als uniform deklariert, weil sie sich nicht von Vertex zu Vertex ändern 
// und nicht von der Vertex-Position abhängen
uniform mat4 uModelMatrix; 
uniform mat4 uViewMatrix;
uniform mat4 uProjectionMatrix;


void main(void) {

  // Setzt der Position des Vertex
  vec4 pos = uProjectionMatrix * uViewMatrix * uModelMatrix * vec4(aVertexPosition, 1.0);
  // ist ein built-in variable, die die endgültige Position des Vertex in der Scene speichert
  gl_Position = pos;
  // fragmentPostition wird an den Fragment Shader weitergegeben, um die Farbe des Fragments zu berechnen
  fragmentPostition = vec4(pos);
}