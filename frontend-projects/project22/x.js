// --- 1. Scene Setup ---
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x000000, 0.012);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 3, 28);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
container.appendChild(renderer.domElement);

// Camera Controls 
const controls = new THREE.OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.maxDistance = 45;
controls.minDistance = 12;

// Helper to create round, glowing point textures dynamically
function createCircleTexture(colorGlowHex) {
    const canvas = document.createElement('canvas');
    canvas.width = 16;
    canvas.height = 16;
    const ctx = canvas.getContext('2d');
    const gradient = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
    gradient.addColorStop(0, 'rgba(255,255,255,1)');
    gradient.addColorStop(0.25, colorGlowHex);
    gradient.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 16, 16);
    return new THREE.CanvasTexture(canvas);
}

// --- 2. Background Cosmic Starfield ---
const starCount = 1200;
const starGeometry = new THREE.BufferGeometry();
const starPositions = new Float32Array(starCount * 3);

for(let i=0; i < starCount * 3; i++) {
    starPositions[i] = (Math.random() - 0.5) * 150;
}
starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
const starMaterial = new THREE.PointsMaterial({
    size: 0.18,
    color: 0xffffff,
    transparent: true,
    opacity: 0.8
});
const starField = new THREE.Points(starGeometry, starMaterial);
scene.add(starField);


// --- 3. Parametric Particle Heart ---
const heartParticleCount = 5000;
const heartGeometry = new THREE.BufferGeometry();
const positions = new Float32Array(heartParticleCount * 3);
const colors = new Float32Array(heartParticleCount * 3);

const targetPositions = [];
const randomSpeeds = [];
const phases = [];

// Vibrant color palette matching the glowing video theme
const colorPalette = [
    new THREE.Color(0xff0055), // Deep Hot Pink
    new THREE.Color(0xff00aa), // Magenta Glow
    new THREE.Color(0xff77aa), // Soft Cotton Pink
    new THREE.Color(0xffffff)  // Sparkle Highlight White
];

// Mathematical formula modeling the 3D heart matrix
function getHeartPoint(t, scale = 1) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    return new THREE.Vector3(x * scale * 0.55, y * scale * 0.55, 0);
}

for (let i = 0; i < heartParticleCount; i++) {
    const t = (i / heartParticleCount) * Math.PI * 2;
    const targetPos = getHeartPoint(t, 1.2);
    
    // Gives the heart shell volumetric 3D thickness 
    const zDepth = (Math.random() - 0.5) * 5.5 * Math.sin(t);
    targetPos.z = zDepth;
    
    // Scattered cosmic initial state
    positions[i * 3] = (Math.random() - 0.5) * 120;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 120;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 120;

    targetPositions.push(targetPos);
    randomSpeeds.push(0.015 + Math.random() * 0.035);
    phases.push(Math.random() * Math.PI * 2);

    const mixedColor = colorPalette[Math.floor(Math.random() * colorPalette.length)].clone();
    colors[i * 3] = mixedColor.r;
    colors[i * 3 + 1] = mixedColor.g;
    colors[i * 3 + 2] = mixedColor.b;
}

heartGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
heartGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

const heartMaterial = new THREE.PointsMaterial({
    size: 0.38,
    vertexColors: true,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    map: createCircleTexture('rgba(255, 0, 120, 0.8)')
});
const heartSystem = new THREE.Points(heartGeometry, heartMaterial);
scene.add(heartSystem);


// --- 4. Rotating Energy Base Ring ---
const floorGeometry = new THREE.RingGeometry(0, 7.5, 64);
const floorMaterial = new THREE.MeshBasicMaterial({
    color: 0xff0055,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.18,
    blending: THREE.AdditiveBlending
});
const floorGlow = new THREE.Mesh(floorGeometry, floorMaterial);
floorGlow.rotation.x = Math.PI / 2;
floorGlow.position.y = -8.5;
scene.add(floorGlow);


// --- 5. Real-time Animation Core Loop ---
const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    
    const elapsedTime = clock.getElapsedTime();
    const positionsArray = heartGeometry.attributes.position.array;

    // Organic breathing & contracting rhythmic compression calculations
    const dynamicHeartbeat = 1.0 + 0.07 * Math.sin(elapsedTime * 4.0) * Math.sin(elapsedTime * 2.0);

    for (let i = 0; i < heartParticleCount; i++) {
        const index = i * 3;
        
        const targetX = targetPositions[i].x * dynamicHeartbeat;
        const targetY = targetPositions[i].y * dynamicHeartbeat;
        const targetZ = targetPositions[i].z * dynamicHeartbeat;

        // Wave movement offset simulator
        const fluidOffset = Math.sin(elapsedTime * 2.5 + phases[i]) * 0.12;

        // Blending current matrix space into calculated target positions
        positionsArray[index] += (targetX - positionsArray[index]) * randomSpeeds[i];
        positionsArray[index + 1] += ((targetY + fluidOffset) - positionsArray[index + 1]) * randomSpeeds[i];
        positionsArray[index + 2] += (targetZ - positionsArray[index + 2]) * randomSpeeds[i];
    }

    heartGeometry.attributes.position.needsUpdate = true;

    // Subtle systemic rotations for structural deep dimension depths
    heartSystem.rotation.y = elapsedTime * 0.15;
    starField.rotation.y = elapsedTime * 0.02;
    floorGlow.scale.setScalar(dynamicHeartbeat);

    controls.update();
    renderer.render(scene, camera);
}

// --- 6. Dynamic Viewport Resizing ---
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Run Engine
animate();
