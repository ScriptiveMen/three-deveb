
attribute vec3 position;
uniform mat4 modelViewMatrix;
uniform mat4 projectionMatrix;

void main() {

    vec4 modelPosition = vec4(position, 1.0);
    vec4 viewPosition = modelViewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;
}