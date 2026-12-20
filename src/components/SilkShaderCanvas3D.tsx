import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

/**
 * SilkShaderCanvas3D — Version 2 ("Éditorial Vogue Paris")
 * Custom GLSL WebGL fragment + vertex shader simulating luminous liquid blush-rose
 * silk & rose-gold specular waves that gently ripple with the cursor.
 */
export const SilkShaderCanvas3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uResolution: { value: new THREE.Vector2(width, height) },
    };

    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      precision highp float;
      uniform float uTime;
      uniform vec2 uMouse;
      uniform vec2 uResolution;
      varying vec2 vUv;

      float wave(vec2 p, float t) {
        float w = 0.0;
        w += sin(p.x * 3.1 + t * 0.55) * cos(p.y * 2.4 - t * 0.42) * 0.45;
        w += sin((p.x * 1.9 - p.y * 2.7) + t * 0.38) * 0.35;
        w += cos((p.x * 4.2 + p.y * 1.6) - t * 0.3) * 0.2;
        return w;
      }

      void main() {
        vec2 uv = vUv;
        vec2 aspectUv = vec2(uv.x * (uResolution.x / max(uResolution.y, 1.0)), uv.y);
        vec2 mouseAspect = vec2(uMouse.x * (uResolution.x / max(uResolution.y, 1.0)), uMouse.y);

        float dist = distance(aspectUv, mouseAspect);
        float ripple = sin(dist * 12.0 - uTime * 2.4) * exp(-dist * 2.6) * 0.14;

        float n = wave(uv * 2.2 + vec2(ripple, -ripple * 0.7), uTime);
        float n2 = wave(uv * 3.5 + vec2(n * 0.45), uTime * 0.8 + 1.4);

        vec3 ivory = vec3(0.985, 0.968, 0.960);
        vec3 blush = vec3(0.945, 0.858, 0.875);
        vec3 rosePetal = vec3(0.905, 0.778, 0.800);
        vec3 roseGold = vec3(0.835, 0.640, 0.585);

        float blend1 = smoothstep(-0.7, 0.8, n);
        vec3 col = mix(ivory, blush, blend1 * 0.85);
        col = mix(col, rosePetal, smoothstep(0.15, 0.95, n2) * 0.48);

        // Specular rose-gold silk vein shimmer
        float vein = 1.0 - smoothstep(0.0, 0.075, abs(n - n2 * 0.65));
        col = mix(col, roseGold, vein * 0.34);

        // Soft pearl highlight around mouse
        float glow = exp(-dist * 3.0) * 0.22;
        col += vec3(1.0, 0.96, 0.94) * glow;

        gl_FragColor = vec4(col, 0.88);
      }
    `;

    const geometry = new THREE.PlaneGeometry(2, 2);
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
    });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const target = { x: 0.5, y: 0.5 };
    const onMove = (e: PointerEvent) => {
      target.x = e.clientX / window.innerWidth;
      target.y = 1.0 - e.clientY / window.innerHeight;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      uniforms.uTime.value = clock.getElapsedTime();
      uniforms.uMouse.value.x += (target.x - uniforms.uMouse.value.x) * 0.05;
      uniforms.uMouse.value.y += (target.y - uniforms.uMouse.value.y) * 0.05;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="pointer-events-none absolute inset-0 z-0" aria-hidden="true" />;
};
