import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

/**
 * CrystalFacetCanvas3D — Version 4 ("Galerie Haute Joaillerie & Avant-Garde")
 * Interactive faceted rose-quartz crystal prism surrounded by precision brushed
 * rose-gold architectural gyro rings (Swiss / Haute Joaillerie aesthetic).
 */
export const CrystalFacetCanvas3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 60);
    camera.position.set(0, 0, 6.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    const ambient = new THREE.AmbientLight(0xfff4f0, 1.3);
    scene.add(ambient);

    const key = new THREE.DirectionalLight(0xffebe4, 2.8);
    key.position.set(4, 6, 5);
    scene.add(key);

    const roseRim = new THREE.PointLight(0xe5a295, 5.2, 16);
    roseRim.position.set(-3, -2, 4);
    scene.add(roseRim);

    const jewelGroup = new THREE.Group();
    scene.add(jewelGroup);

    // Faceted Rose-Quartz Jewel Core
    const gemGeom = new THREE.OctahedronGeometry(1.18, 0);
    gemGeom.scale(0.85, 1.32, 0.85);
    const gemMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#f6d7dc'),
      metalness: 0.04,
      roughness: 0.03,
      transmission: 0.94,
      thickness: 1.9,
      ior: 1.56,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      flatShading: true,
      attenuationColor: new THREE.Color('#e29ea8'),
      attenuationDistance: 2.0,
      envMapIntensity: 1.85,
    });
    const gemMesh = new THREE.Mesh(gemGeom, gemMat);
    jewelGroup.add(gemMesh);

    // Fine Rose-Gold Wireframe Facet Cage around the Jewel
    const edgesGeom = new THREE.EdgesGeometry(gemGeom);
    const edgesMat = new THREE.LineBasicMaterial({ color: 0xc99384, transparent: true, opacity: 0.65 });
    const gemEdges = new THREE.LineSegments(edgesGeom, edgesMat);
    gemEdges.scale.setScalar(1.03);
    jewelGroup.add(gemEdges);

    // Precision Haute Joaillerie Architectural Gyro Rings
    const roseGoldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#dba090'),
      metalness: 0.95,
      roughness: 0.14,
      clearcoat: 1.0,
      envMapIntensity: 1.75,
    });

    const ring1Geom = new THREE.TorusGeometry(1.82, 0.018, 24, 140);
    const ring1 = new THREE.Mesh(ring1Geom, roseGoldMat);
    jewelGroup.add(ring1);

    const ring2Geom = new THREE.TorusGeometry(2.14, 0.011, 20, 140);
    const ring2 = new THREE.Mesh(ring2Geom, roseGoldMat);
    jewelGroup.add(ring2);

    const target = { x: 0, y: 0 };
    const curr = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      target.x = (e.clientX / window.innerWidth - 0.5) * 2;
      target.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 520;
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
      curr.x += (target.x - curr.x) * 0.05;
      curr.y += (target.y - curr.y) * 0.05;

      gemMesh.rotation.y = t * 0.38 + curr.x * 0.6;
      gemMesh.rotation.x = Math.sin(t * 0.4) * 0.18 + curr.y * 0.4;
      gemEdges.rotation.copy(gemMesh.rotation);

      ring1.rotation.x = 1.05 + t * 0.24 + curr.y * 0.25;
      ring1.rotation.y = t * 0.18 + curr.x * 0.35;

      ring2.rotation.x = -0.75 - t * 0.16;
      ring2.rotation.y = -t * 0.22 + curr.x * 0.2;

      jewelGroup.position.y = Math.sin(t * 0.9) * 0.08;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      gemGeom.dispose();
      edgesGeom.dispose();
      ring1Geom.dispose();
      ring2Geom.dispose();
      gemMat.dispose();
      edgesMat.dispose();
      roseGoldMat.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="pointer-events-none h-full w-full" aria-hidden="true" />;
};
