import { useEffect, useRef } from "react";
import type { MeshBasicMaterial, SphereGeometry, WebGLRenderer } from "three";

export function ChromeBall({ photoUrl }: { photoUrl: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let disposed = false;
    let cleanup = () => {};
    void (async () => {
      const THREE = await import("three");
      const { RoomEnvironment } = await import("three/examples/jsm/environments/RoomEnvironment.js");
      if (disposed) return;
      const size = el.clientWidth;
      let renderer: WebGLRenderer;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch (error) {
        console.error("Unable to initialize the profile sphere renderer.", error);
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(size, size);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      el.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const pmrem = new THREE.PMREMGenerator(renderer);
      const environment = pmrem.fromScene(new RoomEnvironment(), 0.04);
      scene.environment = environment.texture;
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.z = 4.1;

      const group = new THREE.Group();
      scene.add(group);
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(1, 96, 96),
        new THREE.MeshStandardMaterial({ color: 0xd8dadf, metalness: 1, roughness: 0.08 }),
      );
      group.add(sphere);

      scene.add(new THREE.AmbientLight(0xffffff, 0.6));

      let photoGeometry: SphereGeometry | undefined;
      let photoMaterial: MeshBasicMaterial | undefined;
      let activePointer: number | null = null;
      let previousX = 0;
      let previousY = 0;
      group.rotation.y = Math.PI;

      const onPointerDown = (event: PointerEvent) => {
        if (event.button !== 0 || activePointer !== null) return;
        activePointer = event.pointerId;
        previousX = event.clientX;
        previousY = event.clientY;
        el.setPointerCapture(event.pointerId);
        event.preventDefault();
      };
      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerId !== activePointer) return;
        group.rotation.y += (event.clientX - previousX) * 0.01;
        group.rotation.x += (event.clientY - previousY) * 0.01;
        previousX = event.clientX;
        previousY = event.clientY;
        renderer.render(scene, camera);
      };
      const onPointerEnd = (event: PointerEvent) => {
        if (event.pointerId === activePointer) activePointer = null;
      };
      el.addEventListener("pointerdown", onPointerDown);
      el.addEventListener("pointermove", onPointerMove);
      el.addEventListener("pointerup", onPointerEnd);
      el.addEventListener("pointercancel", onPointerEnd);
      el.addEventListener("lostpointercapture", onPointerEnd);
      renderer.render(scene, camera);

      cleanup = () => {
        el.removeEventListener("pointerdown", onPointerDown);
        el.removeEventListener("pointermove", onPointerMove);
        el.removeEventListener("pointerup", onPointerEnd);
        el.removeEventListener("pointercancel", onPointerEnd);
        el.removeEventListener("lostpointercapture", onPointerEnd);
        photoGeometry?.dispose();
        photoMaterial?.map?.dispose();
        photoMaterial?.alphaMap?.dispose();
        photoMaterial?.dispose();
        sphere.geometry.dispose();
        sphere.material.dispose();
        environment.dispose();
        renderer.dispose();
        pmrem.dispose();
        renderer.domElement.remove();
      };

      try {
        const tex = await new THREE.TextureLoader().loadAsync(photoUrl);
        if (disposed) {
          tex.dispose();
          return;
        }
        tex.colorSpace = THREE.SRGBColorSpace;

        const mask = document.createElement("canvas");
        mask.width = mask.height = 256;
        const ctx = mask.getContext("2d");
        if (ctx) {
          const g = ctx.createRadialGradient(128, 128, 100, 128, 128, 126);
          g.addColorStop(0, "#fff");
          g.addColorStop(1, "#000");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, 256, 256);
        }
        const span = Math.PI * 0.62;
        const phiSpan = span * (tex.image.width / tex.image.height);
        photoGeometry = new THREE.SphereGeometry(1.015, 64, 64, Math.PI * 1.5 - phiSpan / 2, phiSpan, Math.PI / 2 - span / 2, span);
        photoMaterial = new THREE.MeshBasicMaterial({
          map: tex,
          alphaMap: new THREE.CanvasTexture(mask),
          transparent: true,
          side: THREE.DoubleSide,
          depthWrite: false,
          toneMapped: false,
        });
        const photo = new THREE.Mesh(photoGeometry, photoMaterial);
        photo.renderOrder = 1;
        group.add(photo);
        renderer.render(scene, camera);
      } catch (error) {
        if (!disposed) console.error(`Unable to load the profile portrait from "${photoUrl}".`, error);
      }
    })().catch((error: unknown) => {
      if (!disposed) console.error("Unable to render the profile chrome sphere.", error);
    });
    return () => {
      disposed = true;
      cleanup();
    };
  }, [photoUrl]);

  return (
    <div ref={ref} role="img" aria-label="Drag to rotate the chrome ball and reveal a portrait of Benjamin Keter" className="relative size-56 shrink-0 touch-none cursor-grab select-none active:cursor-grabbing md:size-64">
      <div aria-hidden className="absolute inset-x-8 -bottom-2 h-6 rounded-full bg-foreground/30 blur-xl" />
    </div>
  );
}
