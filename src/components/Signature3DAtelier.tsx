import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Rotate3d } from 'lucide-react';

/**
 * Signature3DAtelier — Interactive 360° draggable 3D Rose-Quartz & Brushed Rose-Gold
 * Luxury Hair Elixir Flacon inspired by Balmain Hair Couture's CGI showcases.
 * Built with Three.js physically-based glass transmission, realistic inner elixir liquid,
 * brushed rose-gold metallic collar & crown cap, and orbiting couture silk rings.
 */
export const Signature3DAtelier: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 520;
    const height = container.clientHeight || 560;

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0, 0.35, 6.2);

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
    renderer.toneMappingExposure = 1.24;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const ambient = new THREE.AmbientLight(0xfff4f0, 1.2);
    scene.add(ambient);

    const spotKey = new THREE.DirectionalLight(0xffe6de, 2.6);
    spotKey.position.set(4, 6, 5);
    scene.add(spotKey);

    const roseRim = new THREE.PointLight(0xe4a092, 4.8, 16);
    roseRim.position.set(-3.5, 1.5, 3.2);
    scene.add(roseRim);

    const pearlBounce = new THREE.PointLight(0xffffff, 2.5, 14);
    pearlBounce.position.set(3, -3, 3.5);
    scene.add(pearlBounce);

    // Master Bottle & Couture Sculpture Group
    const atelierGroup = new THREE.Group();
    scene.add(atelierGroup);

    // Materials
    const crystalGlassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#fcecef'),
      metalness: 0.02,
      roughness: 0.04,
      transmission: 0.94,
      thickness: 1.5,
      ior: 1.52,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.65,
    });

    const elixirLiquidMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#e6b3b8'),
      emissive: new THREE.Color('#d49088'),
      emissiveIntensity: 0.12,
      metalness: 0.1,
      roughness: 0.14,
      transmission: 0.62,
      thickness: 1.2,
      ior: 1.38,
      clearcoat: 0.9,
    });

    const brushedRoseGoldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#dba293'),
      metalness: 0.94,
      roughness: 0.18,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.7,
    });

    const satinChampagneMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f1d5ca'),
      metalness: 0.88,
      roughness: 0.24,
      clearcoat: 0.7,
      envMapIntensity: 1.5,
    });

    // Sculpted Flacon Profile (LatheGeometry for realistic couture perfume/elixir silhouette)
    const outerPoints: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.45),
      new THREE.Vector2(0.86, -1.45),
      new THREE.Vector2(0.95, -1.32),
      new THREE.Vector2(0.98, -0.2),
      new THREE.Vector2(0.92, 0.52),
      new THREE.Vector2(0.68, 0.88),
      new THREE.Vector2(0.36, 1.02),
      new THREE.Vector2(0.36, 1.24),
      new THREE.Vector2(0.26, 1.24),
    ];
    const bottleGeom = new THREE.LatheGeometry(outerPoints, 72);
    const bottleMesh = new THREE.Mesh(bottleGeom, crystalGlassMat);
    atelierGroup.add(bottleMesh);

    // Inner Luminous Rose-Silk Elixir Core
    const liquidPoints: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -1.25),
      new THREE.Vector2(0.76, -1.25),
      new THREE.Vector2(0.82, -1.12),
      new THREE.Vector2(0.84, -0.15),
      new THREE.Vector2(0.78, 0.42),
      new THREE.Vector2(0.55, 0.66),
      new THREE.Vector2(0.0, 0.68),
    ];
    const liquidGeom = new THREE.LatheGeometry(liquidPoints, 64);
    const liquidMesh = new THREE.Mesh(liquidGeom, elixirLiquidMat);
    atelierGroup.add(liquidMesh);

    // Metallic Rose-Gold Base Plinth
    const basePlinthGeom = new THREE.CylinderGeometry(0.88, 0.92, 0.11, 64);
    const basePlinth = new THREE.Mesh(basePlinthGeom, brushedRoseGoldMat);
    basePlinth.position.y = -1.47;
    atelierGroup.add(basePlinth);

    // Metallic Rose-Gold Neck Collar (Balmain-style crisp rings)
    const collarGeom = new THREE.CylinderGeometry(0.39, 0.42, 0.24, 64);
    const collarMesh = new THREE.Mesh(collarGeom, brushedRoseGoldMat);
    collarMesh.position.y = 1.15;
    atelierGroup.add(collarMesh);

    const collarRingGeom = new THREE.TorusGeometry(0.415, 0.025, 24, 64);
    const collarRing = new THREE.Mesh(collarRingGeom, satinChampagneMat);
    collarRing.rotation.x = Math.PI / 2;
    collarRing.position.y = 1.05;
    atelierGroup.add(collarRing);

    // Sculpted Architectural Crown Cap (Faceted Luxury Rose Gold)
    const capGeom = new THREE.CylinderGeometry(0.48, 0.44, 0.56, 32);
    const capMesh = new THREE.Mesh(capGeom, brushedRoseGoldMat);
    capMesh.position.y = 1.56;
    atelierGroup.add(capMesh);

    // Rose-Quartz Cabochon Jewel on top of cap
    const cabochonGeom = new THREE.SphereGeometry(0.28, 40, 32, 0, Math.PI * 2, 0, Math.PI * 0.55);
    const cabochonMesh = new THREE.Mesh(cabochonGeom, crystalGlassMat);
    cabochonMesh.position.y = 1.81;
    atelierGroup.add(cabochonMesh);

    // Engraved Couture Front Medallion Plaque (Brushed Rose Gold)
    const plaqueGeom = new THREE.BoxGeometry(0.92, 1.06, 0.04);
    const plaqueMesh = new THREE.Mesh(plaqueGeom, satinChampagneMat);
    plaqueMesh.position.set(0, -0.32, 0.96);
    atelierGroup.add(plaqueMesh);

    const innerFrameGeom = new THREE.BoxGeometry(0.76, 0.9, 0.05);
    const innerFrameMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#faf4f2'),
      roughness: 0.35,
      metalness: 0.1,
      clearcoat: 0.5,
    });
    const innerFrameMesh = new THREE.Mesh(innerFrameGeom, innerFrameMat);
    innerFrameMesh.position.set(0, -0.32, 0.965);
    atelierGroup.add(innerFrameMesh);

    // Orbiting Sculpted Couture Silk Rings (Balmain CGI Halo)
    const orbit1Geom = new THREE.TorusGeometry(1.75, 0.022, 24, 140);
    const orbit1 = new THREE.Mesh(orbit1Geom, brushedRoseGoldMat);
    orbit1.rotation.set(1.15, 0.45, 0.25);
    atelierGroup.add(orbit1);

    const orbit2Geom = new THREE.TorusGeometry(2.08, 0.012, 20, 140);
    const orbit2 = new THREE.Mesh(orbit2Geom, satinChampagneMat);
    orbit2.rotation.set(0.78, -0.6, 0.4);
    atelierGroup.add(orbit2);

    // Floating Rose-Gold Pearls around flacon
    const pearls: THREE.Mesh[] = [];
    const pearlGeom = new THREE.SphereGeometry(0.065, 24, 24);
    for (let i = 0; i < 6; i++) {
      const p = new THREE.Mesh(pearlGeom, i % 2 === 0 ? brushedRoseGoldMat : crystalGlassMat);
      const angle = (i / 6) * Math.PI * 2;
      p.position.set(Math.cos(angle) * 1.9, (i - 2.5) * 0.42, Math.sin(angle) * 1.9);
      atelierGroup.add(p);
      pearls.push(p);
    }

    // Interactive 360° drag rotation state
    let dragging = false;
    let prevX = 0;
    let prevY = 0;
    let rotVelY = 0.0055;
    let rotVelX = 0;
    let targetRotX = 0.08;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      setIsDragging(true);
      prevX = e.clientX;
      prevY = e.clientY;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    };

    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      prevX = e.clientX;
      prevY = e.clientY;
      atelierGroup.rotation.y += dx * 0.0095;
      targetRotX = Math.max(-0.45, Math.min(0.45, targetRotX + dy * 0.006));
      rotVelY = dx * 0.0014;
      rotVelX = dy * 0.0008;
    };

    const onUp = () => {
      dragging = false;
      setIsDragging(false);
    };

    const dom = renderer.domElement;
    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 560;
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

      if (!dragging) {
        atelierGroup.rotation.y += rotVelY;
        rotVelY += (0.0055 - rotVelY) * 0.03;
        targetRotX += (0.08 + Math.sin(t * 0.5) * 0.05 - targetRotX) * 0.025;
        rotVelX *= 0.92;
      }

      atelierGroup.rotation.x += (targetRotX - atelierGroup.rotation.x) * 0.08 + rotVelX;
      atelierGroup.position.y = Math.sin(t * 1.1) * 0.1;

      orbit1.rotation.z = t * 0.28;
      orbit2.rotation.z = -t * 0.2;

      pearls.forEach((p, idx) => {
        const a = (idx / pearls.length) * Math.PI * 2 + t * 0.35;
        p.position.x = Math.cos(a) * 1.88;
        p.position.z = Math.sin(a) * 1.88;
        p.position.y = Math.sin(t * 1.2 + idx) * 0.65;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      bottleGeom.dispose();
      liquidGeom.dispose();
      basePlinthGeom.dispose();
      collarGeom.dispose();
      collarRingGeom.dispose();
      capGeom.dispose();
      cabochonGeom.dispose();
      plaqueGeom.dispose();
      innerFrameGeom.dispose();
      orbit1Geom.dispose();
      orbit2Geom.dispose();
      pearlGeom.dispose();
      crystalGlassMat.dispose();
      elixirLiquidMat.dispose();
      brushedRoseGoldMat.dispose();
      satinChampagneMat.dispose();
      innerFrameMat.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, []);

  return (
    <div className="relative h-[460px] w-full sm:h-[540px]">
      <div
        ref={containerRef}
        className={`h-full w-full touch-none ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        title="Faites pivoter le flacon 3D à 360°"
      />
      <div className="pointer-events-none absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#C99384]/35 bg-[#FAF7F5]/85 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#5C544E] backdrop-blur-md shadow-sm">
        <Rotate3d className="h-3.5 w-3.5 text-[#C99384]" />
        <span>Explorer en 3D · 360°</span>
      </div>
    </div>
  );
};
