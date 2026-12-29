// The existing hero content remains usable without WebGL.
(() => {
  const canvas = document.getElementById('hero-webgl');
  const fallback = matchMedia('(max-width: 768px), (prefers-reduced-motion: reduce)');
  if (!canvas || !window.THREE || fallback.matches) return;

  const options = { alpha: true, antialias: true };
  const context = canvas.getContext('webgl2', options) || canvas.getContext('webgl', options);
  if (!context) return;
  const renderer = new THREE.WebGLRenderer({ canvas, context, ...options });
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
  camera.position.z = 150;

  const points = Array.from({ length: 500 }, () =>
    new THREE.Vector3().randomDirection().multiplyScalar(20 + Math.random() * 30)
  );
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const colors = points.flatMap(() =>
    new THREE.Color(0xff7e14).lerp(new THREE.Color(0x28a745), Math.random()).toArray()
  );
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  scene.add(new THREE.Points(geometry, new THREE.PointsMaterial({
    vertexColors: true, size: 1.2, transparent: true, opacity: 0.8
  })));

  // Points rotate together, so their connections need computing only once.
  const edges = [];
  for (let i = 0; i < points.length; i++) {
    let count = 0;
    for (let j = i + 1; j < points.length && count < 3; j++) {
      if (points[i].distanceToSquared(points[j]) < 144) {
        edges.push(points[i], points[j]);
        count++;
      }
    }
  }
  scene.add(new THREE.LineSegments(
    new THREE.BufferGeometry().setFromPoints(edges),
    new THREE.LineBasicMaterial({ color: 0xff7e14, transparent: true, opacity: 0.2 })
  ));

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(width, height, false);
  }

  let tilt = 0;
  window.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') tilt = (event.clientY / innerHeight - 0.5) * 0.3;
  });
  let visible = false;
  function render(time) {
    scene.rotation.y = time * 0.00012;
    scene.rotation.x += (tilt - scene.rotation.x) * 0.08;
    renderer.render(scene, camera);
  }
  function updateLoop() {
    renderer.setAnimationLoop(visible && !fallback.matches ? render : null);
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updateLoop();
  }).observe(canvas);
  fallback.addEventListener('change', updateLoop);
  resize();
})();
