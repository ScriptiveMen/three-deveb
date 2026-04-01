varying float vElevation;

void main() {
    vec4 c1 = vec4(0.9922, 0.6745, 0.9059, 1.0);
    vec4 c2 = vec4(1.0, 0.8157, 0.9804, 1.0);
    float v=smoothstep(-.15, .15, vElevation);
    vec4 color = mix(c1,c2, v);
    gl_FragColor = color;
}