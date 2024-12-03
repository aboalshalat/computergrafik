#version 300 es

precision highp float;

uniform vec4 uLightPosition;
uniform vec4 uLightAmbient;
uniform vec4 uLightDiffuse;
uniform vec4 uLightSpecular;

uniform vec4 uMaterialEmission;
uniform vec4 uMaterialAmbient;
uniform vec4 uMaterialDiffuse;
uniform vec4 uMaterialSpecular;
uniform float uMaterialShininess;

in vec3 vVertexPos;
in vec3 vNormalVec;

out vec4 outFragColor;

void main(void) {
    vec3 N = normalize(vNormalVec);
    vec4 emissiv = uMaterialEmission;
    vec4 ambient = uMaterialAmbient * uLightAmbient;
    vec3 Z = vec3(0.0, 0.0, 1.0); // Richtung eines infiniten Augenpunktes (normalisiert)
    vec3 L = vec3(0.0);
    vec3 R = vec3(0.0);

    L = normalize(vec3(uLightPosition) - uLightPosition.w * vVertexPos);
    R = reflect(-L, N);

    vec4 specular = vec4(0.0, 0.0, 0.0, 1.0);
    float a = max(dot(N, L), 0.0);
    if (a > 0.0) {
        float specLight = pow(max(dot(R, Z), 0.0), uMaterialShininess);
        specular = vec4(vec3(specLight), 1.0) * uMaterialSpecular * uLightSpecular;
    }
    
    outFragColor = emissiv + ambient + specular;
    outFragColor = vec4(vNormalVec[0] / vNormalVec[0], 1.0, 1.0, 1.0);
}
