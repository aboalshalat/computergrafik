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

uniform sampler2D uSampler;

in vec3 vVertexPos;
in vec3 vNormalVec;
in vec2 vTextureCord;

out vec4 outFragColor;

void main(void) {
    vec3 N = normalize(vNormalVec);
    vec4 emissiv = uMaterialEmission; //Eigenemission des Materials. "Leuchtwert" hängt nicht von Beleuchtung ab
    vec4 ambient = uMaterialAmbient * uLightAmbient; //ambient Teil der Beleuchtung ergibt sich aus Farbe des Materials und zugehöriger Lichtkonstante
    vec3 Z = vec3(0.0, 0.0, 1.0); // Richtung eines infiniten Augenpunktes (normalisiert)
    vec3 L = vec3(0.0);
    vec3 R = vec3(0.0);

    L = normalize(vec3(uLightPosition) - uLightPosition.w * vVertexPos); //Richtung zum Licht, vom Vertex/Material aus gesehen
    //R = reflect(-L, N); //Ausfallrichtung des Lichtes. Symmetrisch zur Lichtrichtung im Bezug auf den Normalenvektor

    vec3 H = (L + Z) / length(L + Z);

    vec4 specular = vec4(0.0, 0.0, 0.0, 1.0);
    vec4 diffus = vec4(0.0);
    float a = max(dot(N, L), 0.0);
    if (a > 0.0) { //Lichtwinkel kleiner 90° -> Sichtbarer Glanz
        diffus = a * uMaterialDiffuse * uLightDiffuse;
        //float specLight = pow(max(dot(R, Z), 0.0), uMaterialShininess); //je kleiner der Winkel von reflektion zum betrachter, desto höher der Glanz-Effekt
        float specLight = pow(max(dot(N, H), 0.0), uMaterialShininess); //Winkel von H und N ist eine Annäherung an R und A
        specular = vec4(vec3(specLight), 1.0) * uMaterialSpecular * uLightSpecular; //Glanz des Objektes
    }
    
    vec4 textureColor = texture(uSampler, vTextureCord);
    //outFragColor = emissiv + ambient + specular + diffus;
    outFragColor = textureColor + emissiv + ambient + specular + diffus;
    //outFragColor = vec4(vTextureCord.x, vTextureCord.y, 0.0, 1.0);
    
    //outFragColor = vec4(vNormalVec, 1.0);
}
