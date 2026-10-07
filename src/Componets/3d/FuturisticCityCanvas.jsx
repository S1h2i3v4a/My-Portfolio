import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function FuturisticCityCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene, Camera, Renderer Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050508, 0.005);

    const camera = new THREE.PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.set(0, 10, 38);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // 2. High-Powered Cyber Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const pointLightPink = new THREE.PointLight(0xff007f, 8, 200);
    pointLightPink.position.set(-25, 30, 25);
    scene.add(pointLightPink);

    const pointLightCyan = new THREE.PointLight(0x00f5ff, 8, 200);
    pointLightCyan.position.set(25, 30, 25);
    scene.add(pointLightCyan);

    const pointLightPurple = new THREE.PointLight(0xa855f7, 6, 180);
    pointLightPurple.position.set(0, -10, 20);
    scene.add(pointLightPurple);

    // 3. Digital Grid Floor Infrastructure
    const gridHelper = new THREE.GridHelper(500, 100, 0xff007f, 0x00f5ff);
    gridHelper.position.y = -6;
    gridHelper.material.opacity = 0.45;
    gridHelper.material.transparent = true;
    scene.add(gridHelper);

    // Second deeper sub-grid for cyber depth
    const subGrid = new THREE.GridHelper(500, 50, 0x9333ea, 0x1e1b4b);
    subGrid.position.y = -6.2;
    subGrid.material.opacity = 0.25;
    subGrid.material.transparent = true;
    scene.add(subGrid);

    // 4. Instanced 3D Skyscrapers (Futuristic Smart City Skyline)
    const buildingCount = 110;
    const buildingGeo = new THREE.BoxGeometry(1, 1, 1);
    const buildingMat = new THREE.MeshStandardMaterial({
      color: 0x090d16,
      roughness: 0.15,
      metalness: 0.9,
      emissive: 0x061121,
      emissiveIntensity: 0.4,
    });

    const instancedMesh = new THREE.InstancedMesh(buildingGeo, buildingMat, buildingCount);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < buildingCount; i++) {
      const height = Math.random() * 38 + 12;
      const width = Math.random() * 6 + 3.5;
      const depth = Math.random() * 6 + 3.5;

      // Position buildings on sides and back to frame center view
      const side = Math.random() > 0.5 ? 1 : -1;
      const x = side * (Math.random() * 110 + 20);
      const z = -Math.random() * 160 - 5;

      dummy.position.set(x, height / 2 - 6, z);
      dummy.scale.set(width, height, depth);
      dummy.updateMatrix();

      instancedMesh.setMatrixAt(i, dummy.matrix);
    }
    instancedMesh.instanceMatrix.needsUpdate = true;
    scene.add(instancedMesh);

    // Rooftop cyber beacon lights
    const beaconCount = 40;
    const beaconGeo = new THREE.SphereGeometry(0.5, 8, 8);
    const beaconMatPink = new THREE.MeshBasicMaterial({ color: 0xff007f });
    const beaconMatCyan = new THREE.MeshBasicMaterial({ color: 0x00f5ff });
    const beaconGroup = new THREE.Group();

    for (let i = 0; i < beaconCount; i++) {
      const isCyan = i % 2 === 0;
      const beacon = new THREE.Mesh(beaconGeo, isCyan ? beaconMatCyan : beaconMatPink);
      const side = Math.random() > 0.5 ? 1 : -1;
      beacon.position.set(
        side * (Math.random() * 110 + 20),
        Math.random() * 35 + 8,
        -Math.random() * 150 - 5
      );
      beaconGroup.add(beacon);
    }
    scene.add(beaconGroup);

    // 5. Central Holographic Floating AI Core Sphere System
    const coreGroup = new THREE.Group();
    // Positioned in top-right / center area for optimal visibility behind hero
    coreGroup.position.set(4, 9, 0);
    scene.add(coreGroup);

    // Core Layer A: Inner Glowing Faceted Icosahedron Sphere
    const coreGeo = new THREE.IcosahedronGeometry(4.2, 1);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xff007f,
      emissive: 0xec4899,
      emissiveIntensity: 1.5,
      roughness: 0.2,
      metalness: 0.8,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    coreGroup.add(coreMesh);

    // Core Layer B: Inner Wireframe Geometric Cage
    const cageGeo = new THREE.IcosahedronGeometry(4.4, 2);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    coreGroup.add(cageMesh);

    // Core Layer C: Middle Holographic Digital Grid Globe (Latitude & Longitude)
    const globeGeo = new THREE.SphereGeometry(7.5, 28, 28);
    const globeMat = new THREE.MeshBasicMaterial({
      color: 0x00f5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    coreGroup.add(globeMesh);

    // Core Layer D: Outer Geometric Polyhedron Shield
    const shieldGeo = new THREE.IcosahedronGeometry(10.2, 1);
    const shieldMat = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const shieldMesh = new THREE.Mesh(shieldGeo, shieldMat);
    coreGroup.add(shieldMesh);

    // 6. Vibrant Glowing Cyber Orbital Rings
    // Ring 1 (Electric Cyan)
    const ringGeo1 = new THREE.TorusGeometry(12.2, 0.28, 16, 120);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x00f5ff,
      transparent: true,
      opacity: 0.9,
    });
    const ringMesh1 = new THREE.Mesh(ringGeo1, ringMat1);
    ringMesh1.rotation.x = Math.PI / 3;
    coreGroup.add(ringMesh1);

    // Ring 2 (Hot Pink)
    const ringGeo2 = new THREE.TorusGeometry(14.0, 0.25, 16, 120);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0xff007f,
      transparent: true,
      opacity: 0.85,
    });
    const ringMesh2 = new THREE.Mesh(ringGeo2, ringMat2);
    ringMesh2.rotation.y = Math.PI / 4;
    ringMesh2.rotation.z = Math.PI / 6;
    coreGroup.add(ringMesh2);

    // Ring 3 (Neon Purple)
    const ringGeo3 = new THREE.TorusGeometry(15.8, 0.22, 16, 120);
    const ringMat3 = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      transparent: true,
      opacity: 0.8,
    });
    const ringMesh3 = new THREE.Mesh(ringGeo3, ringMat3);
    ringMesh3.rotation.x = -Math.PI / 5;
    ringMesh3.rotation.y = -Math.PI / 3;
    coreGroup.add(ringMesh3);

    // Ring 4 (Dotted Cyber Node Ring)
    const ringGeo4 = new THREE.TorusGeometry(9.6, 0.18, 16, 80);
    const ringMat4 = new THREE.MeshBasicMaterial({
      color: 0xfacc15,
      wireframe: true,
      transparent: true,
      opacity: 0.75,
    });
    const ringMesh4 = new THREE.Mesh(ringGeo4, ringMat4);
    ringMesh4.rotation.x = Math.PI / 2;
    coreGroup.add(ringMesh4);

    // 7. Revolving Cyber Satellites / Energy Orbs
    const satelliteGroup = new THREE.Group();
    const satelliteGeo = new THREE.SphereGeometry(0.7, 16, 16);
    const satColors = [0x00f5ff, 0xff007f, 0xa855f7, 0xfacc15, 0x10b981, 0x3b82f6];

    const satellites = [];
    for (let i = 0; i < 6; i++) {
      const satMat = new THREE.MeshStandardMaterial({
        color: satColors[i % satColors.length],
        emissive: satColors[i % satColors.length],
        emissiveIntensity: 2.0,
      });
      const satMesh = new THREE.Mesh(satelliteGeo, satMat);
      const radius = 17 + i * 1.5;
      const speed = 0.02 + i * 0.005;
      const angle = (i / 6) * Math.PI * 2;
      const yOffset = (i % 2 === 0 ? 1 : -1) * (i * 2);

      satelliteGroup.add(satMesh);
      satellites.push({ mesh: satMesh, radius, speed, angle, yOffset });
    }
    coreGroup.add(satelliteGroup);

    // 8. Swirling Cyber Data Particle Vortex Cloud
    const particleCount = 600;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const cCyan = new THREE.Color(0x00f5ff);
    const cPink = new THREE.Color(0xff007f);
    const cPurple = new THREE.Color(0xa855f7);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      const rad = 5 + Math.random() * 25;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      particlePos[i3] = rad * Math.cos(theta) * Math.cos(phi);
      particlePos[i3 + 1] = rad * Math.sin(phi);
      particlePos[i3 + 2] = rad * Math.sin(theta) * Math.cos(phi);

      const chosenColor = i % 3 === 0 ? cCyan : i % 3 === 1 ? cPink : cPurple;
      particleColors[i3] = chosenColor.r;
      particleColors[i3 + 1] = chosenColor.g;
      particleColors[i3 + 2] = chosenColor.b;
    }

    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePos, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.45,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const particlePoints = new THREE.Points(particleGeo, particleMat);
    coreGroup.add(particlePoints);

    // 9. Flying Futuristic Drones / Cyber Light Streaks
    const streakCount = 12;
    const streakGeo = new THREE.CylinderGeometry(0.08, 0.08, 14, 8);
    streakGeo.rotateZ(Math.PI / 2);
    const streakMat = new THREE.MeshBasicMaterial({
      color: 0x00f5ff,
      transparent: true,
      opacity: 0.75,
    });
    const streakGroup = new THREE.Group();
    const streaks = [];

    for (let i = 0; i < streakCount; i++) {
      const mesh = new THREE.Mesh(streakGeo, streakMat);
      const x = (Math.random() - 0.5) * 200;
      const y = Math.random() * 25 + 2;
      const z = -Math.random() * 120 - 10;
      const speed = (Math.random() * 0.8 + 0.4) * (Math.random() > 0.5 ? 1 : -1);
      mesh.position.set(x, y, z);
      streakGroup.add(mesh);
      streaks.push({ mesh, speed });
    }
    scene.add(streakGroup);

    // 10. Interactive Controls: Mouse + Smooth Scroll Tracker
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;
    let scrollY = 0;
    let targetScrollY = 0;

    const handleMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      targetScrollY = window.scrollY || window.pageYOffset || 0;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // 11. Ultra-Smooth 60FPS Animation Loop (Guaranteed Non-Stop Continuous 360 Rotation)
    let animationId;
    const clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);

      const delta = clock.getDelta();
      const elapsedTime = clock.getElapsedTime();

      // Smooth mouse lerping
      mouseX += (targetMouseX - mouseX) * 0.05;
      mouseY += (targetMouseY - mouseY) * 0.05;

      // Smooth scroll lerping
      scrollY += (targetScrollY - scrollY) * 0.08;

      // CONTINUOUS UNSTOPPABLE 360° ROTATIONS FOR ALL SPHERES & RINGS
      // Inner Faceted Core
      coreMesh.rotation.y += 0.025;
      coreMesh.rotation.x += 0.012;
      coreMesh.rotation.z += 0.008;

      // Wireframe Cage
      cageMesh.rotation.y -= 0.03;
      cageMesh.rotation.z += 0.015;

      // Holographic Latitude/Longitude Globe
      globeMesh.rotation.y += 0.018;
      globeMesh.rotation.x -= 0.009;

      // Outer Polyhedral Shield
      shieldMesh.rotation.y -= 0.012;
      shieldMesh.rotation.z -= 0.007;

      // Orbital Rings (Multi-axis independent high-speed spinning)
      ringMesh1.rotation.z += 0.028;
      ringMesh1.rotation.y += 0.015;

      ringMesh2.rotation.x += 0.024;
      ringMesh2.rotation.z -= 0.018;

      ringMesh3.rotation.y -= 0.026;
      ringMesh3.rotation.x += 0.014;

      ringMesh4.rotation.z += 0.035;

      // Swirling Particle Cloud
      particlePoints.rotation.y -= 0.01;
      particlePoints.rotation.x += 0.005;

      // Orbiting Energy Satellites
      satellites.forEach((sat) => {
        sat.angle += sat.speed;
        sat.mesh.position.x = Math.cos(sat.angle) * sat.radius;
        sat.mesh.position.z = Math.sin(sat.angle) * sat.radius;
        sat.mesh.position.y = Math.sin(sat.angle * 2) * 5 + sat.yOffset;
      });

      // Flying Light Streaks across city
      streaks.forEach((s) => {
        s.mesh.position.x += s.speed;
        if (s.mesh.position.x > 150) s.mesh.position.x = -150;
        if (s.mesh.position.x < -150) s.mesh.position.x = 150;
      });

      // Floating Core Breathing Motion
      coreGroup.position.y = 9 + Math.sin(elapsedTime * 1.8) * 1.2;
      coreGroup.rotation.y = mouseX * 0.4;
      coreGroup.rotation.x = -mouseY * 0.3;

      // DYNAMIC 3D SCROLL CAMERA TRAVEL (Glides dynamically as user scrolls up/down)
      const maxScroll = Math.max(document.body.scrollHeight - window.innerHeight, 1000);
      const scrollProgress = Math.min(Math.max(scrollY / maxScroll, 0), 1);

      // Camera smoothly tracks downwards and slightly backward on scroll
      const camTargetZ = 38 + scrollProgress * 15;
      const camTargetY = 10 - scrollProgress * 8;
      const camTargetX = mouseX * 6 + Math.sin(scrollProgress * Math.PI) * 5;

      camera.position.z += (camTargetZ - camera.position.z) * 0.08;
      camera.position.y += (camTargetY + mouseY * -3 - camera.position.y) * 0.08;
      camera.position.x += (camTargetX - camera.position.x) * 0.08;

      // Camera smoothly points toward the AI core
      camera.lookAt(coreGroup.position.x * 0.3, coreGroup.position.y * 0.6, 0);

      // Digital Grid Floor infinite motion
      gridHelper.position.z = (elapsedTime * 6 + scrollY * 0.04) % 10;
      subGrid.position.z = (elapsedTime * 4 + scrollY * 0.03) % 20;

      renderer.render(scene, camera);
    };

    animate();

    // 12. Resource Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      if (container && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      buildingGeo.dispose();
      buildingMat.dispose();
      beaconGeo.dispose();
      beaconMatPink.dispose();
      beaconMatCyan.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      globeGeo.dispose();
      globeMat.dispose();
      shieldGeo.dispose();
      shieldMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      ringGeo4.dispose();
      ringMat4.dispose();
      satelliteGeo.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      streakGeo.dispose();
      streakMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-100"
      style={{ willChange: "transform" }}
    />
  );
}

