import { useEffect, useRef } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import { Box, Sparkles, Cpu, Award, Zap } from "lucide-react";
import avatarImg from "../../assets/avatar.png";

export default function HeroSphereCore() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 380;
    const height = container.clientHeight || 380;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 16);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const lightCyan = new THREE.PointLight(0x00f5ff, 5, 50);
    lightCyan.position.set(10, 10, 10);
    scene.add(lightCyan);

    const lightPink = new THREE.PointLight(0xff007f, 5, 50);
    lightPink.position.set(-10, -10, 10);
    scene.add(lightPink);

    // Master Rotational Group
    const sphereSystem = new THREE.Group();
    scene.add(sphereSystem);

    // 1. Holographic Wireframe Globe Sphere (Outer)
    const outerGeo = new THREE.SphereGeometry(5.2, 24, 24);
    const outerMat = new THREE.MeshBasicMaterial({
      color: 0x00f5ff,
      wireframe: true,
      transparent: true,
      opacity: 0.55,
    });
    const outerSphere = new THREE.Mesh(outerGeo, outerMat);
    sphereSystem.add(outerSphere);

    // 2. Middle Polyhedron Core (Icosahedron)
    const midGeo = new THREE.IcosahedronGeometry(4.2, 1);
    const midMat = new THREE.MeshBasicMaterial({
      color: 0xff007f,
      wireframe: true,
      transparent: true,
      opacity: 0.7,
    });
    const midSphere = new THREE.Mesh(midGeo, midMat);
    sphereSystem.add(midSphere);

    // 3. Inner Glowing Dodecahedron
    const innerGeo = new THREE.DodecahedronGeometry(3.0, 0);
    const innerMat = new THREE.MeshStandardMaterial({
      color: 0x9333ea,
      emissive: 0xa855f7,
      emissiveIntensity: 1.2,
      roughness: 0.3,
      metalness: 0.8,
      wireframe: true,
    });
    const innerSphere = new THREE.Mesh(innerGeo, innerMat);
    sphereSystem.add(innerSphere);

    // 4. Gyroscopic 3D Rings
    // Ring 1 (Electric Cyan)
    const ringGeo1 = new THREE.TorusGeometry(6.4, 0.12, 16, 100);
    const ringMat1 = new THREE.MeshBasicMaterial({ color: 0x00f5ff });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 3;
    sphereSystem.add(ring1);

    // Ring 2 (Hot Pink)
    const ringGeo2 = new THREE.TorusGeometry(6.9, 0.1, 16, 100);
    const ringMat2 = new THREE.MeshBasicMaterial({ color: 0xff007f });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.y = Math.PI / 4;
    ring2.rotation.z = Math.PI / 6;
    sphereSystem.add(ring2);

    // Ring 3 (Neon Purple)
    const ringGeo3 = new THREE.TorusGeometry(7.4, 0.08, 16, 100);
    const ringMat3 = new THREE.MeshBasicMaterial({ color: 0xa855f7 });
    const ring3 = new THREE.Mesh(ringGeo3, ringMat3);
    ring3.rotation.x = -Math.PI / 4;
    sphereSystem.add(ring3);

    // 5. Orbiting Satellites / Energy Orbs
    const satGroup = new THREE.Group();
    const satGeo = new THREE.SphereGeometry(0.35, 12, 12);
    const satColors = [0x00f5ff, 0xff007f, 0xfacc15, 0x10b981];
    const sats = [];

    for (let i = 0; i < 4; i++) {
      const satMat = new THREE.MeshStandardMaterial({
        color: satColors[i],
        emissive: satColors[i],
        emissiveIntensity: 2.0,
      });
      const satMesh = new THREE.Mesh(satGeo, satMat);
      satGroup.add(satMesh);
      sats.push({
        mesh: satMesh,
        radius: 8.0 + i * 0.4,
        angle: (i / 4) * Math.PI * 2,
        speed: 0.025 + i * 0.008,
      });
    }
    sphereSystem.add(satGroup);

    // 6. Particle Spark Cloud
    const pCount = 150;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(pCount * 3);

    for (let i = 0; i < pCount * 3; i += 3) {
      const r = 4.5 + Math.random() * 4;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      pPos[i] = r * Math.cos(theta) * Math.cos(phi);
      pPos[i + 1] = r * Math.sin(phi);
      pPos[i + 2] = r * Math.sin(theta) * Math.cos(phi);
    }
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      size: 0.22,
      color: 0x00f5ff,
      transparent: true,
      opacity: 0.8,
    });
    const particles = new THREE.Points(pGeo, pMat);
    sphereSystem.add(particles);

    // Mouse Interaction
    let targetRotX = 0;
    let targetRotY = 0;

    const onPointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotY = x * 0.8;
      targetRotX = -y * 0.8;
    };

    container.addEventListener("mousemove", onPointerMove);

    // Resize Handler
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 380;
      const h = container.clientHeight || 380;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    // Continuous 360 Animation Loop
    let animId;
    const animate = () => {
      animId = requestAnimationFrame(animate);

      // Continuous 360 degree rotation
      outerSphere.rotation.y += 0.02;
      outerSphere.rotation.x += 0.008;

      midSphere.rotation.y -= 0.025;
      midSphere.rotation.z += 0.012;

      innerSphere.rotation.y += 0.03;
      innerSphere.rotation.x -= 0.015;

      ring1.rotation.z += 0.032;
      ring1.rotation.y += 0.015;

      ring2.rotation.x += 0.028;
      ring2.rotation.z -= 0.02;

      ring3.rotation.y += 0.026;
      ring3.rotation.x += 0.018;

      particles.rotation.y -= 0.012;

      // Orbiting satellites
      sats.forEach((s) => {
        s.angle += s.speed;
        s.mesh.position.x = Math.cos(s.angle) * s.radius;
        s.mesh.position.z = Math.sin(s.angle) * s.radius;
        s.mesh.position.y = Math.sin(s.angle * 2) * 2.5;
      });

      // Mouse tilt lerp
      sphereSystem.rotation.y += (targetRotY - sphereSystem.rotation.y) * 0.06;
      sphereSystem.rotation.x += (targetRotX - sphereSystem.rotation.x) * 0.06;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("resize", onResize);

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      outerGeo.dispose();
      outerMat.dispose();
      midGeo.dispose();
      midMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      ringGeo3.dispose();
      ringMat3.dispose();
      satGeo.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full max-w-[420px] aspect-square mx-auto flex items-center justify-center">
      {/* 3D WebGL Canvas Layer */}
      <div
        ref={mountRef}
        className="absolute inset-0 w-full h-full z-10 cursor-grab active:cursor-grabbing"
      />

      {/* Central Floating Holographic Avatar Core */}
      <motion.div
        animate={{
          scale: [1, 1.03, 1],
          y: [0, -8, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-20 w-44 h-44 sm:w-52 sm:h-52 rounded-full p-1 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 shadow-[0_0_50px_rgba(236,72,153,0.4)] pointer-events-none"
      >
        <div className="w-full h-full rounded-full overflow-hidden bg-[#090d16] border-2 border-white/30 backdrop-blur-md relative">
          <img
            src={avatarImg}
            alt="Shivam Keshari"
            className="w-full h-full object-cover select-none"
          />
          {/* Subtle Cyber Scanner Line */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-400/20 to-transparent animate-pulse pointer-events-none" />
        </div>
      </motion.div>

      {/* Floating 3D Cyber Badges Around The Sphere */}
      <motion.div
        animate={{ y: [0, -6, 0], rotate: [0, 2, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-3 -right-2 z-30 p-2.5 sm:p-3 rounded-2xl bg-[#090d16]/90 border border-pink-500/40 backdrop-blur-xl shadow-xl flex items-center gap-2.5 pointer-events-none"
      >
        <Box className="w-5 h-5 text-pink-400 animate-spin [animation-duration:6s]" />
        <div>
          <p className="text-xs sm:text-sm font-extrabold text-white leading-tight">400+ Solved</p>
          <p className="text-[11px] font-bold text-white">Java &amp; Core DSA</p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 6, 0], rotate: [0, -2, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        className="absolute -bottom-3 -left-2 z-30 p-2.5 sm:p-3 rounded-2xl bg-[#090d16]/95 border border-cyan-500/50 backdrop-blur-xl shadow-2xl flex items-center gap-2.5 pointer-events-none"
      >
        <Cpu className="w-5 h-5 text-cyan-400 animate-pulse font-bold" />
        <div>
          <p className="text-xs sm:text-sm font-extrabold text-white leading-tight">Full-Stack MERN</p>
          <p className="text-[11px] font-bold text-white">AI &amp; Data Pipeline</p>
        </div>
      </motion.div>

      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-2 -right-4 z-30 px-3.5 py-1.5 rounded-xl bg-purple-500/30 border border-purple-500/50 backdrop-blur-md flex items-center gap-1.5 pointer-events-none shadow-lg"
      >
        <Sparkles className="w-4 h-4 text-purple-300 font-bold" />
        <span className="text-[11px] font-mono font-extrabold text-white">UIT ALLAHABAD '27</span>
      </motion.div>
    </div>
  );
}
