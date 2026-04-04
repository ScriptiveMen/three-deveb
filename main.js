import * as THREE from "three";
import vertex from "./shaders/vertex.glsl";
import fragment from "./shaders/fragment.glsl";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import LocomotiveScroll from "locomotive-scroll";

const locomotiveScroll = new LocomotiveScroll();

gsap.registerPlugin(ScrollTrigger);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    100,
);

camera.position.z = 3;

const geometry = new THREE.IcosahedronGeometry(2.9, 40, 40);
const material = new THREE.ShaderMaterial({
    vertexShader: vertex,
    fragmentShader: fragment,
    uniforms: {
        uTime: { value: 0 },
        uColorChange: { value: 0 },
    },
});
const mesh = new THREE.Mesh(geometry, material);
mesh.position.y = -6;
scene.add(mesh);

const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector("canvas"),
    antialias: true,
    alpha: true,
});

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const tl = gsap.timeline({
    scrollTrigger: {
        trigger: ".landing",
        start: "top 90%",
        end: "bottom 70%",
        scrub: 1,
    },
});

tl.to(
    mesh.position,
    {
        y: 0,
        z: -3,
        ease: "power2.inOut",
    },
    "a",
);
tl.to(
    material.uniforms.uColorChange,
    {
        value: 1,
        ease: "power2.inOut",
    },
    "a",
);

const tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: ".landing",
        start: "top top",
        end: "bottom 132%",
        scrub: true,
    },
});

tl2.to(
    ".heading",
    {
        opacity: 0,
        y: -30,
        ease: "power2.inOut",
    },
    "a",
);

tl2.to(
    ".logo-svg",
    {
        opacity: 0,
        y: -30,
        ease: "power2.inOut",
    },
    "a",
);

tl2.to(
    ".animate-menu",
    {
        opacity: 0,
        y: -30,
        ease: "power2.inOut",
    },
    "a",
);

tl2.to(
    ".subheading",
    {
        opacity: 1,
        y: -30,
        ease: "power2.inOut",
    },
    0.5,
);

tl2.to(
    ".logo-text",
    {
        opacity: 1,
        y: -30,
        ease: "power2.inOut",
    },
    "a",
);

const timer = new THREE.Timer();
function animate() {
    requestAnimationFrame(animate);
    timer.update();
    material.uniforms.uTime.value = timer.getElapsed() * 0.7;
    renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", (e) => {
    camera.aspect = window.innerWidth / window.innerHeight;
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.updateProjectionMatrix();
});
