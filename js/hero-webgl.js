/**
 * AvinyaCareFoundation - WebGL Interactive Hero
 * Healthcare-themed particle network visualizing community connection
 * Uses Three.js for smooth, cursor-responsive motion
 * Gracefully degrades for mobile, low-power devices, and reduced motion
 */

(() => {
  'use strict';

  // Check if Three.js is available and if we're on the homepage
  if (typeof THREE === 'undefined') {
    console.log('[WebGL Hero] Three.js not available - using static fallback');
    return;
  }

  // Only initialize on homepage
  if (!document.body.classList.contains('homepage')) {
    return;
  }

  // Check for reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    console.log('[WebGL Hero] Reduced motion preference detected - using static fallback');
    // Hide the canvas and show static content
    const heroCanvas = document.querySelector('.hero-webgl canvas');
    if (heroCanvas) heroCanvas.style.display = 'none';
    return;
  }

  // Check if we're on a device with limited capabilities
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const isTouchDevice = 'ontouchstart' in window;
  if (isMobile && isTouchDevice) {
    // On mobile, show static fallback only
    console.log('[WebGL Hero] Mobile device - using static fallback');
    const heroCanvas = document.querySelector('.hero-webgl canvas');
    if (heroCanvas) heroCanvas.style.display = 'none';
    // Add a class to show the fallback content
    document.body.classList.add('hero-fallback-enabled');
    return;
  }

  // WebGL Hero Configuration
  const config = {
    particleCount: isMobile ? 200 : 500,
    connectionLength: 150,
    cursorInfluence: 200,
    autoRotate: !isMobile,
    colorPrimary: 0xff7e14,     // Brand orange
    colorSecondary: 0x28a745,   // Healthcare green
    colorAccent: 0x6c757d,      // Medium gray
    backgroundColor: 0xf8f9fa   // Premium off-white
  };

  // Initialize scene
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(config.backgroundColor / 16777215);

  // Camera
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 150;

  // Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2);
  renderer.shadowMap.enabled = false;

  // Append renderer
  const heroCanvas = document.querySelector('.hero-webgl canvas');
  if (heroCanvas) {
    heroCanvas.appendChild(renderer.domElement);
  } else {
    console.error('[WebGL Hero] Canvas element not found');
    return;
  }

  // Particles
  const particlesGeometry = new THREE.BufferGeometry();
  const particleCount = config.particleCount;
  const positions = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount * 1);
  const colors = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    // spherical distribution with more density near center
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const radius = 20 + Math.random() * 30;

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);

    // Size
    sizes[i] = 2 + Math.random() * 2;

    // Color - mix of brand orange and healthcare green
    const colorMix = Math.random();
    const r = colorMix * 255;  // orange range
    const g = (1 - colorMix) * 100 + 50;  // green range
    const b = 180;  // subtle blue
    
    colors[i * 3] = r / 255;
    colors[i * 3 + 1] = g / 255;
    colors[i * 3 + 2] = b / 255;
  }

  particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));
  particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uCursor: { value: new THREE.Vector2(0, 0) }
    },
    vertexShader: `
      attribute float size;
      varying vec3 vColor;
      uniform float uTime;
      uniform vec2 uCursor;
      
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mvPosition;
        gl_PointSize = size * (300.0 / -mvPosition.z);
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      uniform float uTime;
      uniform vec2 uCursor;
      
      void main() {
        // Create a subtle pulse based on time
        float pulse = 0.5 + 0.5 * sin(uTime * 2.0);
        
        // Check if point is near cursor
        float dist = length(vCursor - gl_PointCoord - 0.5);
        float highlight = smoothstep(0.1, 0.0, dist);
        
        // Combine base color with highlight
        vec3 finalColor = mix(vColor, vec3(1.0, 0.8, 0.6), highlight * pulse);
        
        gl_FragColor = vec4(finalColor, 0.8 * pulse);
      }
    `,
    transparent: true,
    vertexColors: true
  });

  const particles = new THREE.Points(particlesGeometry, material);
  scene.add(particles);

// Lines connecting nearby particles
const lineGeometry = new THREE.BufferGeometry();
const lineCount = particleCount;
const maxConnections = 15;
const linePositions = [];

for (let i = 0; i < particleCount; i++) {
  linePositions.push(
    ...positions[i * 3],     // x, y, z for start
    ...positions[i * 3]      // x, y, z for end (will be updated)
  );
}

lineGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(linePositions), 3));

const lineMaterial = new THREE.LineBasicMaterial({
  color: config.colorPrimary,
  linewidth: 2,
  transparent: true,
  opacity: 0.4
});

const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
scene.add(lines);

// Helper: find nearby particles
function getNearbyParticles(currentIndex, maxDistance) {
  const nearby = [];
  const currentPos = new THREE.Vector3(
    positions[currentIndex * 3],
    positions[currentIndex * 3 + 1],
    positions[currentIndex * 3 + 2]
  );

  for (let i = 0; i < particleCount; i++) {
    if (i === currentIndex) continue;
    
    const otherPos = new THREE.Vector3(
      positions[i * 3],
      positions[i * 3 + 1],
      positions[i * 3 + 2]
    );

    const distance = currentPos.distanceTo(otherPos);
    if (distance < maxDistance) {
      nearby.push(i);
    }
  }

  return nearby;
}

// Cursor interaction
const cursor = new THREE.Vector2(0, 0);
document.addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth) * 2 - 1;
  const y = -(e.clientY / window.innerHeight) * 2 + 1;
  cursor.set(x, y);
  
  // Update material uniform
  if (material.uniforms.uCursor) {
    material.uniforms.uCursor.value = cursor;
  }
  if (lines.material.uniforms) {
    lines.material.uniforms.uCursorValue = cursor;
  }
});

// Time animation
let time = 0;
function animate() {
  time += 0.016; // approx 60fps
  
  if (material.uniforms.uTime) {
    material.uniforms.uTime.value = time;
  }
  
  // Rotate particles slowly
  particles.rotation.y += 0.002;
  lines.rotation.y += 0.002;
  
  // Update line connections based on proximity
  const maxConnectionDistance = config.connectionLength;
  const maxLinesPerParticle = maxConnections;
  
  const linePositionsArray = lineGeometry.attributes.position.array;
  
  for (let i = 0; i < particleCount; i++) {
    const nearby = getNearbyParticles(i, maxConnectionDistance);
    const maxLines = Math.min(nearby.length, maxLinesPerParticle);
    
    // Update connections for this particle
    for (let j = 0; j < particleCount * 3; j++) {
      linePositionsArray[j * 2] = positions[i * 3];     // x start
      linePositionsArray[j * 2 + 1] = positions[i * 3 + 1]; // y start
      linePositionsArray[j * 2 + 2] = positions[i * 3 + 2]; // z start
      
      if (j < nearby.length * 3 && j + 1 < nearby.length * 3) {
        linePositionsArray[j * 2 + 3] = positions[nearby[j] * 3];      // x end
        linePositionsArray[j * 2 + 4] = positions[nearby[j] * 3 + 1];  // y end
        linePositionsArray[j * 2 + 5] = positions[nearby[j] * 3 + 2];  // z end
      }
    }
  }
  
  lineGeometry.attributes.position.needsUpdate = true;

  renderer.render(scene, camera);
}

// Resize handler
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Start animation loop
animate();

// Loop
function renderLoop() {
  animate();
  requestAnimationFrame(renderLoop);
}
requestAnimationFrame(renderLoop);

// Cleanup for single-page navigation
let isInitialized = true;

window.addEventListener('beforeunload', () => {
  isInitialized = false;
});

})();