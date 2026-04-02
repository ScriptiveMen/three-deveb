varying float vElevation;
uniform float uColorChange;

void main() {
    vec4 c1 = vec4(0.9922, 0.6745, 0.9059, 1.0);
    vec4 c2 = vec4(1.0, 0.8157, 0.9804, 1.0);

    vec4 c3 = vec4(0.9882, 0.9098, 0.898, 1.0);
    vec4 c4 = vec4(1.0, 0.961, 0.961, 1.0);


    float v=smoothstep(-.15, .15, vElevation);
    vec4 colorPri = mix(c1,c2, v);
    vec4 colorSec = mix(c3,c4, v);

    vec4 finalColor = mix(colorPri, colorSec, uColorChange);
    gl_FragColor = finalColor;
}

