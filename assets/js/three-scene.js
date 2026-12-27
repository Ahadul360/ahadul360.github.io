/**
 * Three.js 3D Hero Scene
 * Futuristic Digital Orbit & Geometric Core
 */
(function () {
  const container = document.getElementById('hero-canvas-container');
  const fallback = document.getElementById('webgl-fallback');
  if (!container) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showFallback() {
    if (fallback) fallback.classList.add('active');
  }

  if (typeof THREE === 'undefined') {
    showFallback();
    return;
  }

  let renderer, scene, camera, animationFrameId;
  let coreGroup, outerIcosahedron, innerCore, particlesMesh;
  let mouseLight;

  let isMobile = window.innerWidth < 768;
  const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

  try {
    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, isMobile ? 5.6 : 5.4);

    renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);
  } catch (e) {
    showFallback();
    return;
  }

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
  scene.add(ambientLight);

  const violetLight = new THREE.PointLight(0x8B5CF6, 2.5, 20);
  violetLight.position.set(4, 3, 4);
  scene.add(violetLight);

  const cyanLight = new THREE.PointLight(0x00E5FF, 2.2, 20);
  cyanLight.position.set(-4, -3, 3);
  scene.add(cyanLight);

  mouseLight = new THREE.PointLight(0xA3FFCB, 1.4, 15);
  mouseLight.position.set(0, 0, 5);
  scene.add(mouseLight);

  // Core Group centered cleanly inside its dedicated Hero Visual Stage
  coreGroup = new THREE.Group();
  coreGroup.position.set(0, 0, 0);
  scene.add(coreGroup);

  // 1. Outer Wireframe Geometric Sculpture
  const icosaGeo = new THREE.IcosahedronGeometry(1.55, 1);
  const icosaMat = new THREE.MeshPhysicalMaterial({
    color: 0x8B5CF6,
    emissive: 0x2E1065,
    emissiveIntensity: 0.4,
    roughness: 0.2,
    metalness: 0.8,
    wireframe: true,
    transparent: true,
    opacity: 0.65
  });
  outerIcosahedron = new THREE.Mesh(icosaGeo, icosaMat);
  coreGroup.add(outerIcosahedron);

  // 2. Inner Glowing Core
  const innerGeo = new THREE.OctahedronGeometry(0.85, 0);
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x00E5FF,
    emissive: 0x00E5FF,
    emissiveIntensity: 0.35,
    roughness: 0.15,
    metalness: 0.9,
    transparent: true,
    opacity: 0.85
  });
  innerCore = new THREE.Mesh(innerGeo, innerMat);
  coreGroup.add(innerCore);

  // 3. Floating Particles
  const particleCount = isMobile ? 90 : 220;
  const particleGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 14;
    positions[i + 1] = (Math.random() - 0.5) * 10;
    positions[i + 2] = (Math.random() - 0.5) * 8;
  }

  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0x00E5FF,
    size: isMobile ? 0.035 : 0.04,
    transparent: true,
    opacity: 0.55
  });
  particlesMesh = new THREE.Points(particleGeo, particleMat);
  scene.add(particlesMesh);

  // Mouse interaction
  function onMouseMove(e) {
    if (isMobile) return;
    mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
  }

  if (!prefersReducedMotion) {
    window.addEventListener('mousemove', onMouseMove, { passive: true });
  }

  // Resize handler
  function onResize() {
    if (!container || !renderer || !camera) return;
    isMobile = window.innerWidth < 768;
    camera.position.z = isMobile ? 5.6 : 5.4;
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (width === 0 || height === 0) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }
  window.addEventListener('resize', onResize, { passive: true });

  // Animation Loop
  const clock = new THREE.Clock();

  function animate() {
    animationFrameId = requestAnimationFrame(animate);
    if (document.hidden) return;
    const elapsed = clock.getElapsedTime();

    if (!prefersReducedMotion) {
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      outerIcosahedron.rotation.y = elapsed * 0.18 + mouse.x * 0.35;
      outerIcosahedron.rotation.x = elapsed * 0.12 + mouse.y * 0.35;

      innerCore.rotation.y = -elapsed * 0.3;
      innerCore.rotation.z = elapsed * 0.2;

      particlesMesh.rotation.y = elapsed * 0.03 + mouse.x * 0.08;

      // Subtle scroll transformation
      const scrollY = window.scrollY || 0;
      coreGroup.position.y = -scrollY * 0.0008;
      coreGroup.rotation.z = scrollY * 0.0007;

      // Mouse-following light
      mouseLight.position.x = mouse.x * 4;
      mouseLight.position.y = mouse.y * 4;
    }

    renderer.render(scene, camera);
  }

  animate();

  // Cleanup on page unload
  window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(animationFrameId);
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('resize', onResize);

    icosaGeo.dispose();
    icosaMat.dispose();
    innerGeo.dispose();
    innerMat.dispose();
    particleGeo.dispose();
    particleMat.dispose();
    renderer.dispose();
  });
})();
