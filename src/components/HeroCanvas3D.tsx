import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * HeroCanvas3D — Real-time WebGL Three.js scene blending Balmain Hair Couture's
 * metallic rose-gold CGI luxury with Rossano Ferretti's airy, serene movement.
 * Renders a flowing sculpted metallic rose-gold silk torus-wave, translucent
 * rose-quartz crystal spheres, and drifting champagne-gold dust particles.
 */
export const HeroCanvas3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // Studio reflection environment so rose gold & crystal gleam realistically
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    // Warm feminine studio lights
    const ambient = new THREE.AmbientLight(0xfff5f2, 1.3);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffe9e2, 2.2);
    keyLight.position.set(5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xe5a99c, 4.0, 22);
    rimLight.position.set(-4, -2, 5);
    scene.add(rimLight);

    const softFill = new THREE.PointLight(0xffffff, 2.2, 20);
    softFill.position.set(3, -4, 4);
    scene.add(softFill);

    // Master floating luxury group
    const sculptureGroup = new THREE.Group();
    scene.add(sculptureGroup);

    // 1. Flowing Couture Rose-Gold Silk Ribbon (TorusKnot sculpted ultra-thin & organic)
    const ribbonGeom = new THREE.TorusKnotGeometry(2.05, 0.085, 280, 36, 2, 3);
    const roseGoldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#dfa899'),
      metalness: 0.92,
      roughness: 0.16,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      reflectivity: 1.0,
      envMapIntensity: 1.5,
    });
    const ribbonMesh = new THREE.Mesh(ribbonGeom, roseGoldMat);
    ribbonMesh.scale.set(1.25, 0.95, 0.85);
    ribbonMesh.position.set(1.6, 0.15, -0.8);
    sculptureGroup.add(ribbonMesh);

    // 2. Delicate Secondary Champagne Silk Halo Ring
    const haloGeom = new THREE.TorusGeometry(2.75, 0.018, 24, 180);
    const champagneMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f2d6cc'),
      metalness: 0.88,
      roughness: 0.2,
      clearcoat: 0.9,
      envMapIntensity: 1.4,
    });
    const haloRing = new THREE.Mesh(haloGeom, champagneMat);
    haloRing.position.set(1.5, 0.2, -1.2);
    haloRing.rotation.set(0.65, 0.35, 0.2);
    sculptureGroup.add(haloRing);

    // 3. Translucent Rose-Quartz Crystal Dewdrops
    const quartzMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f7dfe3'),
      metalness: 0.04,
      roughness: 0.05,
      transmission: 0.92,
      thickness: 1.4,
      ior: 1.48,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      attenuationColor: new THREE.Color('#e6b6be'),
      attenuationDistance: 2.2,
    });

    const orbs: Array<{ mesh: THREE.Mesh; basePos: THREE.Vector3; speed: number; amp: number; phase: number }> = [];
    const orbSpecs = [
      { r: 0.42, pos: new THREE.Vector3(-2.8, 1.5, 0.5), speed: 0.7, amp: 0.22, phase: 0 },
      { r: 0.26, pos: new THREE.Vector3(3.4, -1.35, 0.9), speed: 0.9, amp: 0.18, phase: 1.8 },
      { r: 0.18, pos: new THREE.Vector3(-1.3, -1.9, 1.1), speed: 1.1, amp: 0.15, phase: 3.1 },
      { r: 0.32, pos: new THREE.Vector3(0.4, 2.2, -0.5), speed: 0.65, amp: 0.2, phase: 4.5 },
    ];

    orbSpecs.forEach((spec) => {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(spec.r, 48, 48), quartzMat);
      mesh.position.copy(spec.pos);
      sculptureGroup.add(mesh);
      orbs.push({ mesh, basePos: spec.pos.clone(), speed: spec.speed, amp: spec.amp, phase: spec.phase });
    });

    // 4. Drifting Rose-Gold Starlight Micro-Particles
    const particleCount = 110;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));

    const particleMat = new THREE.PointsMaterial({
      color: 0xd39b8c,
      size: 0.048,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    // Interactive pointer & scroll tracking
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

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

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.045;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.045;

      const scrollFactor = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5);

      // Gentle hypnotic luxury motion
      ribbonMesh.rotation.x = t * 0.14 + currentMouse.y * 0.25 + scrollFactor * 0.45;
      ribbonMesh.rotation.y = t * 0.19 + currentMouse.x * 0.35;
      ribbonMesh.rotation.z = Math.sin(t * 0.25) * 0.15;

      haloRing.rotation.x = 0.65 + Math.sin(t * 0.3) * 0.14 + currentMouse.y * 0.18;
      haloRing.rotation.y = 0.35 + t * 0.11 + currentMouse.x * 0.2;

      sculptureGroup.position.y = -scrollFactor * 0.9;
      sculptureGroup.position.x = currentMouse.x * 0.28;

      orbs.forEach((o) => {
        o.mesh.position.y = o.basePos.y + Math.sin(t * o.speed + o.phase) * o.amp;
        o.mesh.position.x = o.basePos.x + Math.cos(t * o.speed * 0.7 + o.phase) * (o.amp * 0.6);
      });

      particles.rotation.y = t * 0.028 + currentMouse.x * 0.08;
      particles.rotation.x = currentMouse.y * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      ribbonGeom.dispose();
      roseGoldMat.dispose();
      haloGeom.dispose();
      champagneMat.dispose();
      quartzMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      envTex.dispose();
      pmremGenerator.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0 z-0 opacity-90"
      aria-hidden="true"
    />
  );
};
