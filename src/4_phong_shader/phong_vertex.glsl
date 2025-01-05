#version 300 es

in vec3 aVertexPosition;
in vec3 aNormalVec;
in vec2 aTextureCord;

uniform mat4 uModelMatrix;
uniform mat4 uViewMatrix;
uniform mat4 uProjectionMatrix;
uniform mat3 uNormalMatrix;

out vec3 vVertexPos;
out vec3 vNormalVec;
out vec2 vTextureCord;

void main(void) {
    gl_Position = uProjectionMatrix * uViewMatrix * uModelMatrix * vec4(aVertexPosition, 1);

    vec4 pos = uViewMatrix * uModelMatrix * vec4(aVertexPosition, 1);
    vVertexPos = pos.xyz / pos.w;
    vNormalVec = normalize(uNormalMatrix * aNormalVec);
    vTextureCord = aTextureCord;
}
