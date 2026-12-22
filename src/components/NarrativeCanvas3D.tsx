import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface NarrativeCanvas3DProps {
  /** Ref storing smooth 0..1 scroll progress through the 3D Narrative story */
  progressRef: React.MutableRefObject<number>;
}

/**
 * NarrativeCanvas3D — tinyPod-inspired Scroll-Choreographed 3D Narrative Stage.
 * A single pinned Three.js WebGL luxury rose-quartz & brushed rose-gold Hair Elixir
 * sculpture whose position, rotation, zoom, orbiting silk rings, and EXPLODED CAP
 * assembly smoothly animate in real time directly in sync with the user's scroll!
 */
export const NarrativeCanvas3D: React.FC<NarrativeCanvas3DProps> = ({ progressRef }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(0, 0.1, 7.6);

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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    // Warm feminine luxury lighting
    scene.add(new THREE.AmbientLight(0xfff5f2, 1.25));

    const keyLight = new THREE.DirectionalLight(0xffe9e0, 2.7);
    keyLight.position.set(5, 7, 6);
    scene.add(keyLight);

    const rimRose = new THREE.PointLight(0xe5a294, 5.2, 22);
    rimRose.position.set(-4.5, 1.5, 4);
    scene.add(rimRose);

    const bouncePearl = new THREE.PointLight(0xffffff, 2.6, 18);
    bouncePearl.position.set(3.5, -3.5, 4);
    scene.add(bouncePearl);

    // Master choreographed sculpture root
    const heroRig = new THREE.Group();
    scene.add(heroRig);

    // Materials — vibrant luminous rose-quartz crystal & brilliant champagne gold (never dull!)
    const crystalGlassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#ff8eb6'),
      metalness: 0.08,
      roughness: 0.06,
      transmission: 0.45,
      transparent: true,
      opacity: 0.92,
      thickness: 1.5,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.85,
    });

    const elixirCoreMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#e8437f'),
      emissive: new THREE.Color('#d62b69'),
      emissiveIntensity: 0.28,
      metalness: 0.18,
      roughness: 0.12,
      clearcoat: 1.0,
    });

    const brushedRoseGoldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#eab85e'),
      metalness: 0.96,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.95,
    });

    const champagneMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f7d58b'),
      metalness: 0.92,
      roughness: 0.18,
      clearcoat: 0.85,
      envMapIntensity: 1.75,
    });

    // Crisp engraved couture medallion texture ("LE SALON — BY DORIANA") in Noir Velours & Rose Couture
    const labelCanvas = document.createElement('canvas');
    labelCanvas.width = 512;
    labelCanvas.height = 600;
    const lctx = labelCanvas.getContext('2d');
    if (lctx) {
      const g = lctx.createLinearGradient(0, 0, 512, 600);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.55, '#fff0f6');
      g.addColorStop(1, '#ffe4ef');
      lctx.fillStyle = g;
      lctx.fillRect(0, 0, 512, 600);
      lctx.strokeStyle = '#E53E78';
      lctx.lineWidth = 10;
      lctx.strokeRect(22, 22, 468, 556);
      lctx.fillStyle = '#171215';
      lctx.textAlign = 'center';
      lctx.font = '700 46px sans-serif';
      lctx.fillText('LE SALON', 256, 255);
      lctx.fillStyle = '#E53E78';
      lctx.font = '600 25px sans-serif';
      lctx.fillText('— BY DORIANA —', 256, 308);
      lctx.fillStyle = '#4E3F47';
      lctx.font = 'italic 32px Georgia, serif';
      lctx.fillText('Édition Couture', 256, 380);
      lctx.font = '600 18px sans-serif';
      lctx.fillStyle = '#B87C24';
      lctx.fillText('BAUDOUR · BELGIQUE', 256, 472);
    }
    const labelTex = new THREE.CanvasTexture(labelCanvas);
    labelTex.colorSpace = THREE.SRGBColorSpace;
    const ivoryPlaqueMat = new THREE.MeshPhysicalMaterial({
      map: labelTex,
      roughness: 0.25,
      metalness: 0.08,
      clearcoat: 0.75,
    });

    // --- PART 1: Bottle Body Group ---
    const bodyGroup = new THREE.Group();
    heroRig.add(bodyGroup);

    const outerPts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.45),
      new THREE.Vector2(0.86, -1.45),
      new THREE.Vector2(0.96, -1.32),
      new THREE.Vector2(0.99, -0.18),
      new THREE.Vector2(0.92, 0.54),
      new THREE.Vector2(0.68, 0.9),
      new THREE.Vector2(0.36, 1.04),
      new THREE.Vector2(0.36, 1.24),
      new THREE.Vector2(0.25, 1.24),
    ];
    const bottleGeom = new THREE.LatheGeometry(outerPts, 64);
    bodyGroup.add(new THREE.Mesh(bottleGeom, crystalGlassMat));

    const liquidPts: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.25),
      new THREE.Vector2(0.76, -1.25),
      new THREE.Vector2(0.83, -1.1),
      new THREE.Vector2(0.85, -0.14),
      new THREE.Vector2(0.78, 0.44),
      new THREE.Vector2(0.55, 0.68),
      new THREE.Vector2(0.0, 0.7),
    ];
    const liquidGeom = new THREE.LatheGeometry(liquidPts, 56);
    const liquidMesh = new THREE.Mesh(liquidGeom, elixirCoreMat);
    bodyGroup.add(liquidMesh);

    const baseGeom = new THREE.CylinderGeometry(0.89, 0.93, 0.12, 64);
    const baseMesh = new THREE.Mesh(baseGeom, brushedRoseGoldMat);
    baseMesh.position.y = -1.48;
    bodyGroup.add(baseMesh);

    // Front Couture Medallion
    const plaqueGeom = new THREE.BoxGeometry(0.92, 1.08, 0.04);
    const plaque = new THREE.Mesh(plaqueGeom, champagneMat);
    plaque.position.set(0, -0.32, 0.96);
    bodyGroup.add(plaque);

    const innerPlaqueGeom = new THREE.BoxGeometry(0.78, 0.94, 0.05);
    const innerPlaque = new THREE.Mesh(innerPlaqueGeom, ivoryPlaqueMat);
    innerPlaque.position.set(0, -0.32, 0.968);
    bodyGroup.add(innerPlaque);

    // --- PART 2: Explodable Collar & Crown Cap Group (lifts smoothly on scroll like tinyPod!) ---
    const capGroup = new THREE.Group();
    heroRig.add(capGroup);

    const collarGeom = new THREE.CylinderGeometry(0.4, 0.43, 0.24, 64);
    const collar = new THREE.Mesh(collarGeom, brushedRoseGoldMat);
    collar.position.y = 1.15;
    capGroup.add(collar);

    const capGeom = new THREE.CylinderGeometry(0.49, 0.45, 0.56, 36);
    const cap = new THREE.Mesh(capGeom, brushedRoseGoldMat);
    cap.position.y = 1.56;
    capGroup.add(cap);

    const jewelGeom = new THREE.SphereGeometry(0.28, 36, 28, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const jewel = new THREE.Mesh(jewelGeom, crystalGlassMat);
    jewel.position.y = 1.82;
    capGroup.add(jewel);

    // --- PART 3: Orbiting Couture Silk Halos & Floating Rose-Quartz Pearls ---
    const ring1Geom = new THREE.TorusGeometry(1.78, 0.024, 24, 128);
    const ring1 = new THREE.Mesh(ring1Geom, brushedRoseGoldMat);
    ring1.rotation.set(1.12, 0.4, 0.2);
    heroRig.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(2.22, 0.013, 20, 128);
    const ring2 = new THREE.Mesh(ring2Geom, champagneMat);
    ring2.rotation.set(0.76, -0.55, 0.35);
    heroRig.add(ring2);

    const pearlGeom = new THREE.SphereGeometry(0.085, 24, 24);
    const pearls: THREE.Mesh[] = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(pearlGeom, i % 2 === 0 ? crystalGlassMat : brushedRoseGoldMat);
      heroRig.add(m);
      pearls.push(m);
    }

    // Subtle drifting rose-gold starlight particles
    const pCount = 90;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    const pGeom = new THREE.BufferGeometry();
    pGeom.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xd3998a,
      size: 0.046,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeom, pMat);
    scene.add(particles);

    // Pointer subtle parallax
    const pointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };
    const onPointer = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Smooth keyframe interpolation helper
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const smoothstep = (e0: number, e1: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - e0) / (e1 - e0)));
      return t * t * (3 - 2 * t);
    };

    let smoothP = 0;
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      const isMobile = window.innerWidth < 1024;

      // Silky damped scroll progress (0..1)
      const targetP = Math.max(0, Math.min(1, progressRef.current));
      smoothP += (targetP - smoothP) * 0.08;

      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.05;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.05;

      const a2 = smoothstep(0.14, 0.34, smoothP);
      const a3 = smoothstep(0.38, 0.56, smoothP);
      const a4 = smoothstep(0.62, 0.78, smoothP);
      const a5 = smoothstep(0.84, 0.98, smoothP);

      // Horizontal stage travel
      const xAmp = isMobile ? 0.5 : 2.35;
      let targetX = 0;
      targetX = lerp(targetX, xAmp, a2);
      targetX = lerp(targetX, 0, a3);
      targetX = lerp(targetX, -xAmp, a4);
      targetX = lerp(targetX, 0, a5);

      // Vertical positioning (centered cleanly between Act 1 headline and bottom CTA!)
      let targetY = isMobile ? -0.15 : -0.22;
      targetY = lerp(targetY, 0.08, a2);
      targetY = lerp(targetY, -0.05, a3);
      targetY = lerp(targetY, 0.05, a4);
      targetY = lerp(targetY, -0.1, a5);

      // Camera Z zoom (well-proportioned opening frame -> macro close-up in Act 3!)
      const baseZ = isMobile ? 11.4 : 9.6;
      let camZ = baseZ;
      camZ = lerp(camZ, baseZ - 1.1, a2);
      camZ = lerp(camZ, baseZ - 2.6, a3);
      camZ = lerp(camZ, baseZ - 0.8, a4);
      camZ = lerp(camZ, baseZ + 0.6, a5);

      camera.position.z = camZ;
      camera.position.x = smoothPointer.x * 0.28;
      camera.position.y = 0.1 + smoothPointer.y * 0.18;
      camera.lookAt(0, 0, 0);

      heroRig.position.x = targetX;
      heroRig.position.y = targetY + Math.sin(t * 1.15) * 0.09;

      // Full 720-degree scroll-driven sculptural spin + tilt
      heroRig.rotation.y = smoothP * Math.PI * 3.8 + t * 0.18 + smoothPointer.x * 0.22;
      heroRig.rotation.x =
        Math.sin(smoothP * Math.PI * 2.5) * 0.34 + smoothPointer.y * 0.12;
      heroRig.rotation.z =
        Math.sin(smoothP * Math.PI * 2) * 0.22;

      // Exploded Cap Lift (peaks in Act 2 & Act 3, snaps back closed in Act 4!)
      const capExplode = smoothstep(0.18, 0.36, smoothP) * (1 - smoothstep(0.66, 0.82, smoothP));
      capGroup.position.y = capExplode * 0.92;
      capGroup.rotation.y = capExplode * Math.PI * 0.75;

      // Expanding Silk Halos (open dramatically during Ybera macro act)
      const haloScale = 1 + a3 * 0.32 - a5 * 0.15;
      ring1.scale.setScalar(haloScale);
      ring2.scale.setScalar(haloScale * 1.05);
      ring1.rotation.z = t * 0.32 + smoothP * 4.2;
      ring2.rotation.z = -t * 0.24 - smoothP * 3.4;

      // Orbiting crystal pearls expand outward on scroll
      const orbitRadius = 1.95 + capExplode * 0.55;
      pearls.forEach((p, idx) => {
        const angle = (idx / pearls.length) * Math.PI * 2 + t * 0.35 + smoothP * 3.2;
        p.position.x = Math.cos(angle) * orbitRadius;
        p.position.z = Math.sin(angle) * orbitRadius;
        p.position.y = Math.sin(t * 1.3 + idx * 0.9) * (0.65 + capExplode * 0.45);
      });

      particles.rotation.y = t * 0.03 + smoothP * 0.9;
      particles.position.y = -smoothP * 1.2;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      bottleGeom.dispose();
      liquidGeom.dispose();
      baseGeom.dispose();
      plaqueGeom.dispose();
      innerPlaqueGeom.dispose();
      collarGeom.dispose();
      capGeom.dispose();
      jewelGeom.dispose();
      ring1Geom.dispose();
      ring2Geom.dispose();
      pearlGeom.dispose();
      pGeom.dispose();
      crystalGlassMat.dispose();
      elixirCoreMat.dispose();
      brushedRoseGoldMat.dispose();
      champagneMat.dispose();
      ivoryPlaqueMat.dispose();
      labelTex.dispose();
      pMat.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progressRef]);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none h-full w-full"
      aria-hidden="true"
    />
  );
};
