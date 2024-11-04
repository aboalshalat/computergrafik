#version 300 es

// This is a dummy fragment shader that sets the output color to white.
// Fragment shaders don't have a default precision so we need to pick one. 
// highp is a good default. It means "high precision"
precision highp float;

// The position of the fragment in 3D space.
in vec3 fragmentPostition;
// The output color of the fragment.
out vec4 outFragColor;

void main(void) {
    // offset the fragment position by (0.75, 0.75, 0.0) and set the output color to white.
    // vec3 ist ein 3D Vektor x y z
    vec3 offset = vec3(0.75, 0.75, 0.0);
    // vec4 ist ein 4D Vektor x y z w
    outFragColor = vec4((fragmentPostition + offset) / 1.5, 1.0);
}
