import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import ParticleSystem from './ParticleSystem.js';
import HandTracker from './HandTracker.js';

// 1. Scene Setup
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0f172a, 0.02);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 25);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.autoRotate = true;
controls.autoRotateSpeed = 0.5;

// 2. Initialize Subsystems
const particleSystem = new ParticleSystem(scene);
const handTracker = new HandTracker('webcam-video', 'status');

// 3. UI Event Listeners
document.querySelectorAll('.template-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.template-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        const template = e.target.getAttribute('data-template');
        particleSystem.setShape(template);
    });
});

document.getElementById('color-picker').addEventListener('input', (e) => {
    particleSystem.setColor(e.target.value);
});

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// 4. Render Loop
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    controls.update();

    const time = clock.getElapsedTime();
    
    // Retrieve tracking states from HandTracker and dispatch them
    const currentTension = handTracker.getSmoothedTension();
    const isHandDetected = handTracker.isHandDetected();

    // The particle system consumes inputs and renders appropriately
    particleSystem.update(time, currentTension, isHandDetected);
    
    renderer.render(scene, camera);
}

animate();
