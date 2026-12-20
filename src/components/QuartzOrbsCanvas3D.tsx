import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * QuartzOrbsCanvas3D — Version 3 ("Palais Sensoriel 3D & Diagnostic")
 * Floating translucent rose-quartz crystal orbs and metallic rose-gold couture
 * rings gently levitating in a sunlit blush studio environment.
 */
export const QuartzOrbsCanvas3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 80);
    camera.position.set(0, 0, 9.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const ambient = new THREE.AmbientLight(0xfff5f3, 1.4);
    scene.add(ambient);

    const key = new THREE.DirectionalLight(0xffeae4, 2.2);
    key.position.set(4, 6, 7);
    scene.add(key);

    const group = new THREE.Group();
    scene.add(group);

    const quartzMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f7dce1'),
      metalness: 0.02,
      roughness: 0.05,
      transmission: 0.92,
      thickness: 1.6,
      ior: 1.5,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      attenuationColor: new THREE.Color('#e6b2bb'),
      attenuationDistance: 2.4,
    });

    const roseGoldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#dca292'),
      metalness: 0.94,
      roughness: 0.15,
      clearcoat: 1.0,
      envMapIntensity: 1.6,
    });

    const pearlMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#fff4f1'),
      metalness: 0.25,
      roughness: 0.18,
      clearcoat: 1.0,
      iridescence: 0.6,
    });

    const items: Array<{ mesh: THREE.Object3D; base: THREE.Vector3; speed: number; amp: number; phase: number; rot: number }> = [];

    const specs = [
      { type: 'orb', r: 0.72, pos: [-3.9, 1.8, -0.4], speed: 0.7, amp: 0.28, phase: 0.2, rot: 0.2 },
      { type: 'orb', r: 0.52, pos: [4.1, 1.4, -0.8], speed: 0.85, amp: 0.24, phase: 1.4, rot: -0.25 },
      { type: 'ring', r: 1.05, pos: [-4.2, -1.6, -1.2], speed: 0.6, amp: 0.22, phase: 2.3, rot: 0.35 },
      { type: 'ring', r: 0.9, pos: [3.8, -1.7, -0.5], speed: 0.75, amp: 0.26, phase: 3.8, rot: -0.3 },
      { type: 'pearl', r: 0.32, pos: [-2.1, 2.5, 0.4], speed: 1.05, amp: 0.18, phase: 4.9, rot: 0.4 },
      { type: 'pearl', r: 0.26, pos: [2.2, 2.3, 0.6], speed: 0.95, amp: 0.2, phase: 0.9, rot: -0.35 },
      { type: 'orb', r: 0.36, pos: [0.1, -2.5, 0.3], speed: 0.8, amp: 0.16, phase: 2.8, rot: 0.15 },
    ] as const;

    const disposables: THREE.BufferGeometry[] = [];
    specs.forEach((s) => {
      let geom: THREE.BufferGeometry;
      let mat: THREE.Material;
      if (s.type === 'ring') {
        geom = new THREE.TorusGeometry(s.r, 0.035, 24, 96);
        mat = roseGoldMat;
      } else if (s.type === 'pearl') {
        geom = new THREE.SphereGeometry(s.r, 40, 40);
        mat = pearlMat;
      } else {
        geom = new THREE.SphereGeometry(s.r, 48, 48);
        mat = quartzMat;
      }
      disposables.push(geom);
      const mesh = new THREE.Mesh(geom, mat);
      mesh.position.set(s.pos[0], s.pos[1], s.pos[2]);
      if (s.type === 'ring') {
        mesh.rotation.set(0.9, 0.4, 0.2);
      }
      group.add(mesh);
      items.push({
        mesh,
        base: new THREE.Vector3(s.pos[0], s.pos[1], s.pos[2]),
        speed: s.speed,
        amp: s.amp,
        phase: s.phase,
        rot: s.rot,
      });
    });

    const targetMouse = { x: 0, y: 0 };
    const currMouse = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      currMouse.x += (targetMouse.x - currMouse.x) * 0.04;
      currMouse.y += (targetMouse.y - currMouse.y) * 0.04;

      group.position.x = currMouse.x * 0.35;
      group.position.y = currMouse.y * 0.22;

      items.forEach((it) => {
        it.mesh.position.y = it.base.y + Math.sin(t * it.speed + it.phase) * it.amp;
        it.mesh.position.x = it.base.x + Math.cos(t * it.speed * 0.7 + it.phase) * (it.amp * 0.5);
        it.mesh.rotation.x += 0.003 * it.rot;
        it.mesh.rotation.y += 0.006 * it.rot;
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      disposables.forEach((g) => g.dispose());
      quartzMat.dispose();
      roseGoldMat.dispose();
      pearlMat.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="pointer-events-none absolute inset-0 z-0 opacity-95" aria-hidden="true" />;
};
