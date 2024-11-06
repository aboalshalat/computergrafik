#version 300 es

// This is a dummy fragment shader that sets the output color to white.
// Fragment shaders don't have a default precision so we need to pick one. 
// highp is a good default. It means "high precision"
precision highp float;

// The position of the fragment in 3D space.
in vec3 fragmentPostition;
// The output color of the fragment.
out vec4 outFragColor;
uniform vec4 uColor;

void main(void) {
    outFragColor = uColor;
}
