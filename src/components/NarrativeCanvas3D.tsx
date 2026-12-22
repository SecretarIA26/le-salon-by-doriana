import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface NarrativeCanvas3DProps {
  /** Ref storing smooth 0..1 scroll progress through the 3D Narrative story */
  progressRef: React.MutableRefObject<number>;
}

/**
 * Create a refined emerald-cut (chamfered rectangle) 2D shape for a Chanel / Baccarat
 * style architectural crystal parfum & hair-elixir flacon.
 */
function createEmeraldCutShape(width: number, depth: number, chamfer: number): THREE.Shape {
  const hw = width / 2;
  const hd = depth / 2;
  const c = chamfer;
  const s = new THREE.Shape();
  s.moveTo(-hw + c, -hd);
  s.lineTo(hw - c, -hd);
  s.lineTo(hw, -hd + c);
  s.lineTo(hw, hd - c);
  s.lineTo(hw - c, hd);
  s.lineTo(-hw + c, hd);
  s.lineTo(-hw, hd - c);
  s.lineTo(-hw, -hd + c);
  s.closePath();
  return s;
}

/**
 * NarrativeCanvas3D — Architectural Haute-Parfumerie 3D Sculpture (Chanel N°5 / Baccarat / Balmain).
 * Faceted clear crystal glass flacon filled with warm champagne-rosé silk elixir,
 * fluted 18k brushed gold collar, obsidian-lacquer monolith cap that lifts smoothly on scroll,
 * and whisper-thin sculpted gold silk ribbons. Refined, timeless, and tailored for an upscale salon.
 */
export const NarrativeCanvas3D: React.FC<NarrativeCanvas3DProps> = ({ progressRef }) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 60);
    camera.position.set(0, 0.08, 8.6);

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
    renderer.toneMappingExposure = 1.15;
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    // Real studio softbox reflections (critical for realistic Baccarat glass & brushed gold)
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.035).texture;
    scene.environment = envTex;

    // Refined studio jewelry lighting (warm ivory key, champagne rim, subtle obsidian contrast)
    scene.add(new THREE.AmbientLight(0xfffaf6, 0.9));

    const keyLight = new THREE.DirectionalLight(0xfff4e8, 2.8);
    keyLight.position.set(5.5, 8, 7);
    scene.add(keyLight);

    const rimChampagne = new THREE.PointLight(0xe8c796, 4.2, 22);
    rimChampagne.position.set(-5, 2.2, 4.5);
    scene.add(rimChampagne);

    const rimRose = new THREE.PointLight(0xd992a8, 2.2, 18);
    rimRose.position.set(4.5, -2.5, 4);
    scene.add(rimRose);

    const heroRig = new THREE.Group();
    scene.add(heroRig);

    // =========================================================================
    // HAUTE-PARFUMERIE PHOTOREALISTIC MATERIALS
    // =========================================================================
    // 1. Thick clear architectural crystal glass (Chanel / Baccarat style)
    const clearCrystalMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#fffdfb'),
      metalness: 0.02,
      roughness: 0.035,
      transmission: 0.92,
      transparent: true,
      opacity: 1,
      thickness: 1.8,
      ior: 1.54,
      attenuationColor: new THREE.Color('#f2dfd8'),
      attenuationDistance: 3.4,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      envMapIntensity: 2.1,
    });

    // 2. Warm Chanel N°5 / Kérastase Champagne-Gold Elixir Oil (rich luxury amber-gold inside clear crystal!)
    const champagneElixirMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#d29d6d'),
      emissive: new THREE.Color('#8f5732'),
      emissiveIntensity: 0.16,
      metalness: 0.18,
      roughness: 0.14,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
      envMapIntensity: 1.5,
    });

    // 3. Satin-Brushed 18k Champagne Gold
    const brushedGoldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#d8b46c'),
      metalness: 0.96,
      roughness: 0.2,
      clearcoat: 0.65,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.85,
    });

    // 4. Piano-Lacquer Obsidian Noir (Chanel cap & plinth accent)
    const obsidianLacquerMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#151013'),
      metalness: 0.18,
      roughness: 0.07,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 2.0,
    });

    // 5. Crisp Parisian Cotton-Paper Couture Label ("LE SALON — BY DORIANA")
    const labelCanvas = document.createElement('canvas');
    labelCanvas.width = 640;
    labelCanvas.height = 760;
    const lctx = labelCanvas.getContext('2d');
    if (lctx) {
      lctx.fillStyle = '#fdfaf7';
      lctx.fillRect(0, 0, 640, 760);

      // Subtle ivory-cotton border & double hairline Chanel frame
      lctx.strokeStyle = '#171215';
      lctx.lineWidth = 10;
      lctx.strokeRect(24, 24, 592, 712);

      lctx.strokeStyle = '#c59c54';
      lctx.lineWidth = 3;
      lctx.strokeRect(42, 42, 556, 676);

      lctx.textAlign = 'center';
      lctx.fillStyle = '#9c7838';
      lctx.font = '500 20px sans-serif';
      lctx.fillText('HAUTE COIFFURE', 320, 150);

      lctx.fillStyle = '#151013';
      lctx.font = '400 68px Georgia, serif';
      lctx.fillText('LE SALON', 320, 315);

      lctx.fillStyle = '#a8345e';
      lctx.font = 'italic 42px Georgia, serif';
      lctx.fillText('by Doriana', 320, 382);

      // Thin gold divider
      lctx.fillStyle = '#c59c54';
      lctx.fillRect(240, 442, 160, 2);

      lctx.fillStyle = '#4a3d43';
      lctx.font = '500 22px sans-serif';
      lctx.fillText('ÉLIXIR DE SOIE', 320, 515);

      lctx.fillStyle = '#8b7780';
      lctx.font = '500 18px sans-serif';
      lctx.fillText('BAUDOUR  ·  BELGIQUE', 320, 622);
    }
    const labelTex = new THREE.CanvasTexture(labelCanvas);
    labelTex.colorSpace = THREE.SRGBColorSpace;
    labelTex.anisotropy = 8;

    const labelMat = new THREE.MeshPhysicalMaterial({
      map: labelTex,
      roughness: 0.42,
      metalness: 0.02,
      clearcoat: 0.15,
    });

    // =========================================================================
    // PART 1: ARCHITECTURAL EMERALD-CUT CRYSTAL BOTTLE BODY
    // =========================================================================
    const bodyGroup = new THREE.Group();
    heroRig.add(bodyGroup);

    const outerShape = createEmeraldCutShape(1.58, 0.88, 0.24);
    const outerBottleGeom = new THREE.ExtrudeGeometry(outerShape, {
      depth: 2.08,
      bevelEnabled: true,
      bevelThickness: 0.08,
      bevelSize: 0.065,
      bevelSegments: 5,
    });
    outerBottleGeom.center();
    outerBottleGeom.rotateX(Math.PI / 2);
    const outerBottle = new THREE.Mesh(outerBottleGeom, clearCrystalMat);
    outerBottle.position.y = -0.15;
    bodyGroup.add(outerBottle);

    // Inner champagne-rosé liquid volume (leaves thick heavy Baccarat crystal base!)
    const innerShape = createEmeraldCutShape(1.3, 0.64, 0.18);
    const liquidGeom = new THREE.ExtrudeGeometry(innerShape, {
      depth: 1.54,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 3,
    });
    liquidGeom.center();
    liquidGeom.rotateX(Math.PI / 2);
    const liquidMesh = new THREE.Mesh(liquidGeom, champagneElixirMat);
    liquidMesh.position.y = -0.02;
    bodyGroup.add(liquidMesh);

    // Heavy brushed-gold recessed base accent rim
    const baseRimShape = createEmeraldCutShape(1.52, 0.82, 0.22);
    const baseRimGeom = new THREE.ExtrudeGeometry(baseRimShape, {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    baseRimGeom.center();
    baseRimGeom.rotateX(Math.PI / 2);
    const baseRim = new THREE.Mesh(baseRimGeom, brushedGoldMat);
    baseRim.position.y = -1.29;
    bodyGroup.add(baseRim);

    // Glass neck cylinder & fine gold atomizer stem (revealed when cap lifts!)
    const neckGeom = new THREE.CylinderGeometry(0.28, 0.34, 0.32, 48);
    const neck = new THREE.Mesh(neckGeom, clearCrystalMat);
    neck.position.y = 1.08;
    bodyGroup.add(neck);

    const atomizerGeom = new THREE.CylinderGeometry(0.18, 0.18, 0.34, 36);
    const atomizer = new THREE.Mesh(atomizerGeom, brushedGoldMat);
    atomizer.position.y = 1.32;
    bodyGroup.add(atomizer);

    // Flush Haute-Parfumerie Front Label Plaque (recessed cleanly on front glass plane)
    const goldBackGeom = new THREE.BoxGeometry(0.98, 1.18, 0.018);
    const goldBack = new THREE.Mesh(goldBackGeom, brushedGoldMat);
    goldBack.position.set(0, -0.1, 0.506);
    bodyGroup.add(goldBack);

    const labelPlaneGeom = new THREE.PlaneGeometry(0.94, 1.14);
    const labelPlane = new THREE.Mesh(labelPlaneGeom, labelMat);
    labelPlane.position.set(0, -0.1, 0.518);
    bodyGroup.add(labelPlane);

    // =========================================================================
    // PART 2: EXPLODABLE OBSIDIAN & 18K FLUTED GOLD CAP (Lifts smoothly on scroll)
    // =========================================================================
    const capGroup = new THREE.Group();
    heroRig.add(capGroup);

    // Fluted 18k champagne-gold collar band
    const collarGeom = new THREE.CylinderGeometry(0.35, 0.37, 0.22, 48);
    const collar = new THREE.Mesh(collarGeom, brushedGoldMat);
    collar.position.y = 1.18;
    capGroup.add(collar);

    // Faceted Obsidian-Noir Chanel-inspired Monolith Cap
    const capShape = createEmeraldCutShape(0.86, 0.62, 0.14);
    const capGeom = new THREE.ExtrudeGeometry(capShape, {
      depth: 0.62,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.038,
      bevelSegments: 4,
    });
    capGeom.center();
    capGeom.rotateX(Math.PI / 2);
    const cap = new THREE.Mesh(capGeom, obsidianLacquerMat);
    cap.position.y = 1.62;
    capGroup.add(cap);

    // Subtle 18k Gold Monogram Inlay Ring on top of cap
    const topRingGeom = new THREE.TorusGeometry(0.18, 0.014, 16, 48);
    topRingGeom.rotateX(Math.PI / 2);
    const topRing = new THREE.Mesh(topRingGeom, brushedGoldMat);
    topRing.position.y = 1.98;
    capGroup.add(topRing);

    // =========================================================================
    // PART 3: TWO WHISPER-THIN SCULPTURAL GOLD SILK RIBBONS (NO candy balls!)
    // =========================================================================
    const ring1Geom = new THREE.TorusGeometry(1.92, 0.011, 20, 140);
    const ring1 = new THREE.Mesh(ring1Geom, brushedGoldMat);
    ring1.rotation.set(1.18, 0.35, 0.16);
    heroRig.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(2.34, 0.0065, 16, 140);
    const ring2 = new THREE.Mesh(ring2Geom, brushedGoldMat);
    ring2.rotation.set(0.82, -0.48, 0.28);
    heroRig.add(ring2);

    // Ultra-fine champagne-gold micro-dust (barely-there luxury ambiance)
    const pCount = 55;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 14;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 10;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1.5;
    }
    const pGeom = new THREE.BufferGeometry();
    pGeom.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0xc9a35d,
      size: 0.032,
      transparent: true,
      opacity: 0.42,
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

      const targetP = Math.max(0, Math.min(1, progressRef.current));
      smoothP += (targetP - smoothP) * 0.075;

      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.045;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.045;

      const a2 = smoothstep(0.14, 0.34, smoothP);
      const a3 = smoothstep(0.38, 0.56, smoothP);
      const a4 = smoothstep(0.62, 0.78, smoothP);
      const a5 = smoothstep(0.84, 0.98, smoothP);

      const xAmp = isMobile ? 0.45 : 2.35;
      let targetX = 0;
      targetX = lerp(targetX, xAmp, a2);
      targetX = lerp(targetX, 0, a3);
      targetX = lerp(targetX, -xAmp, a4);
      targetX = lerp(targetX, 0, a5);

      let targetY = isMobile ? -0.22 : -0.28;
      targetY = lerp(targetY, 0.04, a2);
      targetY = lerp(targetY, -0.04, a3);
      targetY = lerp(targetY, 0.04, a4);
      targetY = lerp(targetY, -0.08, a5);

      const baseZ = isMobile ? 13.0 : 11.4;
      let camZ = baseZ;
      camZ = lerp(camZ, baseZ - 1.6, a2);
      camZ = lerp(camZ, baseZ - 3.2, a3);
      camZ = lerp(camZ, baseZ - 1.2, a4);
      camZ = lerp(camZ, baseZ + 0.4, a5);

      camera.position.z = camZ;
      camera.position.x = smoothPointer.x * 0.24;
      camera.position.y = 0.08 + smoothPointer.y * 0.15;
      camera.lookAt(0, 0, 0);

      heroRig.position.x = targetX;
      heroRig.position.y = targetY + Math.sin(t * 0.95) * 0.06;

      // Graceful couture 3/4 starting angle (never flat straight-on) + scroll rotation
      heroRig.rotation.y = -0.32 + smoothP * Math.PI * 3.4 + t * 0.14 + smoothPointer.x * 0.2;
      heroRig.rotation.x = 0.08 + Math.sin(smoothP * Math.PI * 2.2) * 0.26 + smoothPointer.y * 0.1;
      heroRig.rotation.z = Math.sin(smoothP * Math.PI * 2) * 0.14;

      // Architectural Cap Lift (revealing brushed gold atomizer on scroll!)
      const capExplode = smoothstep(0.18, 0.36, smoothP) * (1 - smoothstep(0.66, 0.82, smoothP));
      capGroup.position.y = capExplode * 0.78;
      capGroup.rotation.y = capExplode * Math.PI * 0.5;

      const haloScale = 1 + a3 * 0.28 - a5 * 0.14;
      ring1.scale.setScalar(haloScale);
      ring2.scale.setScalar(haloScale * 1.04);
      ring1.rotation.z = t * 0.22 + smoothP * 3.4;
      ring2.rotation.z = -t * 0.16 - smoothP * 2.8;

      particles.rotation.y = t * 0.02 + smoothP * 0.7;
      particles.position.y = -smoothP * 1.0;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);
      outerBottleGeom.dispose();
      liquidGeom.dispose();
      baseRimGeom.dispose();
      neckGeom.dispose();
      atomizerGeom.dispose();
      goldBackGeom.dispose();
      labelPlaneGeom.dispose();
      collarGeom.dispose();
      capGeom.dispose();
      topRingGeom.dispose();
      ring1Geom.dispose();
      ring2Geom.dispose();
      pGeom.dispose();
      clearCrystalMat.dispose();
      champagneElixirMat.dispose();
      brushedGoldMat.dispose();
      obsidianLacquerMat.dispose();
      labelMat.dispose();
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
