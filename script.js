const canvas = document.querySelector("#fashionScene");
const glow = document.querySelector(".cursor-glow");

document.addEventListener("pointermove", (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

function initFashionScene() {
  if (!window.THREE || !canvas) return;

  const scene = new THREE.Scene();
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0.75, 7.8);

  const ambient = new THREE.AmbientLight(0xffffff, 2.4);
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(3, 5, 4);
  const roseLight = new THREE.PointLight(0xef6f67, 1.2, 8);
  roseLight.position.set(-3, 2, 3);
  scene.add(ambient, key, roseLight);

  const group = new THREE.Group();
  scene.add(group);

  const torsoMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x2f3632,
    roughness: 0.36,
    metalness: 0.05,
    clearcoat: 0.45,
    clearcoatRoughness: 0.35
  });

  const dressMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xef6f67,
    roughness: 0.5,
    metalness: 0.02,
    clearcoat: 0.2,
    side: THREE.DoubleSide
  });

  const accentMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xf2b7aa,
    roughness: 0.42,
    metalness: 0.08,
    transmission: 0.04
  });

  const bodice = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.9, 1.55, 36), torsoMaterial);
  bodice.scale.z = 0.72;
  bodice.position.y = 0.45;
  group.add(bodice);

  const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.74, 36, 18), torsoMaterial);
  shoulder.scale.set(1.28, 0.34, 0.72);
  shoulder.position.y = 1.23;
  group.add(shoulder);

  const skirt = new THREE.Mesh(new THREE.ConeGeometry(1.7, 2.15, 72, 1, true), dressMaterial);
  skirt.position.y = -1.25;
  skirt.rotation.y = Math.PI / 72;
  group.add(skirt);

  const neckline = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.045, 10, 80, Math.PI * 1.4), accentMaterial);
  neckline.position.set(0, 1.52, 0.12);
  neckline.rotation.set(0.05, 0, Math.PI * 1.1);
  group.add(neckline);

  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.83, 0.05, 12, 90), accentMaterial);
  belt.position.y = -0.43;
  belt.scale.z = 0.72;
  group.add(belt);

  const petalMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xf7d8ce,
    roughness: 0.62,
    metalness: 0.01,
    side: THREE.DoubleSide
  });

  for (let i = 0; i < 26; i += 1) {
    const ribbon = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 1.2, 1, 8), petalMaterial);
    const angle = (i / 26) * Math.PI * 2;
    ribbon.position.set(Math.cos(angle) * 2.7, Math.sin(i * 1.7) * 1.15, Math.sin(angle) * 1.1);
    ribbon.rotation.set(Math.sin(angle) * 0.7, angle, Math.cos(angle) * 0.4);
    ribbon.userData = { angle, speed: 0.35 + Math.random() * 0.45, radius: 2.25 + Math.random() * 0.85 };
    group.add(ribbon);
  }

  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(2.1, 2.45, 0.22, 72),
    new THREE.MeshPhysicalMaterial({ color: 0xcbd3bd, roughness: 0.5, metalness: 0.04 })
  );
  pedestal.position.y = -2.45;
  group.add(pedestal);

  function resize() {
    const rect = canvas.getBoundingClientRect();
    renderer.setSize(rect.width, rect.height, false);
    camera.aspect = rect.width / Math.max(rect.height, 1);
    camera.updateProjectionMatrix();
  }

  function animate(time = 0) {
    const t = time * 0.001;
    group.rotation.y = Math.sin(t * 0.45) * 0.24;
    group.rotation.x = Math.sin(t * 0.35) * 0.05;
    group.children.forEach((child) => {
      if (!child.userData || child.userData.angle === undefined) return;
      const angle = child.userData.angle + t * child.userData.speed;
      child.position.x = Math.cos(angle) * child.userData.radius;
      child.position.z = Math.sin(angle) * 1.05;
      child.position.y += Math.sin(t + child.userData.angle) * 0.0018;
      child.rotation.y = angle;
    });
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }

  resize();
  window.addEventListener("resize", resize);
  animate();
}

initFashionScene();
