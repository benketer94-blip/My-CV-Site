// Renders one static chrome sphere with the same three.js setup as the profile ball
// and exposes it as the --sphere-img CSS variable used by every .sphere element.
let started = false;

export async function installChromeSprite() {
  if (started) return;
  started = true;
  const THREE = await import("three");
  const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(384, 384);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.add(new THREE.AmbientLight(0xffffff, 0.6));
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  camera.position.z = 3.87;
  const ball = new THREE.Mesh(
    new THREE.SphereGeometry(1, 96, 96),
    new THREE.MeshStandardMaterial({ color: 0xd8dadf, metalness: 1, roughness: 0.08 }),
  );
  ball.rotation.y = 0.6;
  scene.add(ball);
  renderer.render(scene, camera);
  const url = renderer.domElement.toDataURL("image/png");
  document.documentElement.style.setProperty("--sphere-img", `url(${url})`);
  pmrem.dispose();
  renderer.dispose();
}
