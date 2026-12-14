import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { COMPONENT_SECTIONS } from "../data/portfolioData";

const LABEL_MAP = Object.fromEntries(COMPONENT_SECTIONS.map((c) => [c.key, c]));

function createSoftParticleTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, "rgba(186, 230, 253, 0.95)");
  grad.addColorStop(0.45, "rgba(56, 189, 248, 0.35)");
  grad.addColorStop(1, "rgba(56, 189, 248, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

function createRotatorUnit(radius, ringHex, ownerKey) {
  const group = new THREE.Group();
  const housingMat = new THREE.MeshStandardMaterial({
    color: 0x0b101b,
    metalness: 0.82,
    roughness: 0.3,
  });
  const housing = new THREE.Mesh(
    new THREE.TorusGeometry(radius, radius * 0.11, 12, 32),
    housingMat
  );
  housing.userData.componentKey = ownerKey;
  group.add(housing);

  const rgbMat = new THREE.MeshStandardMaterial({
    color: ringHex,
    emissive: ringHex,
    emissiveIntensity: 1.2,
    roughness: 0.2,
    transparent: true,
    opacity: 1,
  });
  const rgbRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.87, radius * 0.052, 10, 32),
    rgbMat
  );
  rgbRing.userData.componentKey = ownerKey;
  group.add(rgbRing);

  const rotor = new THREE.Group();
  const hubMat = new THREE.MeshStandardMaterial({
    color: 0x161f33,
    metalness: 0.88,
    roughness: 0.22,
  });
  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.24, radius * 0.24, radius * 0.14, 18),
    hubMat
  );
  hub.rotation.x = Math.PI / 2;
  hub.userData.componentKey = ownerKey;
  rotor.add(hub);

  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.55,
    roughness: 0.3,
    emissive: ringHex,
    emissiveIntensity: 0.2,
  });
  const bladeGeo = new THREE.BoxGeometry(radius * 0.16, radius * 0.56, 0.014);
  for (let i = 0; i < 7; i++) {
    const wrap = new THREE.Group();
    wrap.rotation.z = (i / 7) * Math.PI * 2;
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    blade.position.y = radius * 0.46;
    blade.rotation.y = 0.42;
    blade.userData.componentKey = ownerKey;
    wrap.add(blade);
    rotor.add(wrap);
  }
  group.add(rotor);
  return { group, rotor, materials: [housingMat, rgbMat, hubMat, bladeMat], rgbMat };
}

export default function HeroCoreStage({
  active,
  stage,
  selectedKey,
  reducedMotion,
  explosionTrigger,
  reassembleTrigger,
  onExplodeStart,
  onExplodeComplete,
  onReassembleComplete,
  onSelectComponent,
  onWebGLError,
}) {
  const mountRef = useRef(null);
  const labelRefs = useRef({});
  const stageRef = useRef(stage);
  const selectedRef = useRef(selectedKey);
  const hoveredRef = useRef(null);
  const timelineRef = useRef(null);
  const controlsRef = useRef(null);
  const [hoveredKey, setHoveredKey] = useState(null);

  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  useEffect(() => {
    selectedRef.current = selectedKey;
  }, [selectedKey]);

  // Main Three.js + GSAP Timeline Stage
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      onWebGLError?.();
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x03050a);
    scene.fog = new THREE.FogExp2(0x03050a, 0.048);

    const camera = new THREE.PerspectiveCamera(
      isMobile ? 48 : 42,
      window.innerWidth / window.innerHeight,
      0.08,
      60
    );

    const baseCamZ = isMobile ? 8.2 : 5.35;
    const explodedCamZ = isMobile ? 10.6 : 6.55;
    const camState = {
      px: isMobile ? 0.35 : 2.35,
      py: isMobile ? 0.85 : 0.72,
      pz: baseCamZ,
      lx: isMobile ? 0 : -0.18,
      ly: isMobile ? 0.62 : 0.14,
      lz: 0,
      fov: isMobile ? 50 : 42,
    };
    camera.position.set(camState.px, camState.py, camState.pz);
    camera.lookAt(camState.lx, camState.ly, camState.lz);

    // ── Cinematic Lighting ────────────────────────────────────────────────────
    scene.add(new THREE.AmbientLight(0x94a3b8, 0.46));

    const keyLight = new THREE.DirectionalLight(0xe0f2fe, 1.55);
    keyLight.position.set(4.5, 6.5, 5.5);
    if (!isMobile) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
    }
    scene.add(keyLight);

    const cyanRim = new THREE.PointLight(0x22d3ee, 2.8, 16);
    cyanRim.position.set(3.4, 2.1, 2.6);
    scene.add(cyanRim);

    const blueFill = new THREE.PointLight(0x3b82f6, 2.4, 16);
    blueFill.position.set(0.0, 0.5, 2.2);
    scene.add(blueFill);

    const purpleRim = new THREE.PointLight(0xa855f7, 2.5, 16);
    purpleRim.position.set(-3.3, 1.3, 2.4);
    scene.add(purpleRim);

    // ── Studio Reflective Floor & Rings ───────────────────────────────────────
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(15, 64),
      new THREE.MeshStandardMaterial({
        color: 0x050811,
        metalness: 0.85,
        roughness: 0.26,
      })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.52;
    floor.receiveShadow = true;
    scene.add(floor);

    const floorRing = new THREE.Mesh(
      new THREE.TorusGeometry(2.65, 0.022, 14, 96),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x22d3ee,
        emissiveIntensity: 1.4,
      })
    );
    floorRing.rotation.x = Math.PI / 2;
    floorRing.position.y = -1.5;
    scene.add(floorRing);

    // ── Subtle Atmospheric Particles ──────────────────────────────────────────
    const particleCount = isMobile ? 45 : 95;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 11;
      pPositions[i * 3 + 1] = Math.random() * 5.2 - 1.3;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 9;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const particleTex = createSoftParticleTexture();
    const particleMat = new THREE.PointsMaterial({
      size: 0.085,
      map: particleTex,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // ── Shared Material Factory & Component Registry ──────────────────────────
    const componentRegistry = {};
    const registerMat = (key, mat, baseEmissive = 0) => {
      if (!componentRegistry[key]) {
        componentRegistry[key] = {
          group: null,
          materials: [],
          anchorLocal: new THREE.Vector3(),
          zoomCamPos: new THREE.Vector3(),
          zoomLookOffset: new THREE.Vector3(),
          hitMeshes: [],
        };
      }
      componentRegistry[key].materials.push({
        mat,
        baseEmissive,
        baseOpacity: mat.opacity ?? 1,
      });
      return mat;
    };

    const tagGroupMeshes = (group, key) => {
      group.traverse((child) => {
        if (child.isMesh) {
          child.userData.componentKey = key;
          child.castShadow = !isMobile;
          child.receiveShadow = !isMobile;
        }
      });
    };

    const addHitBox = (group, key, w, h, d, ox = 0, oy = 0, oz = 0) => {
      const hit = new THREE.Mesh(
        new THREE.BoxGeometry(w, h, d),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.position.set(ox, oy, oz);
      hit.userData.componentKey = key;
      group.add(hit);
      componentRegistry[key].hitMeshes.push(hit);
    };

    const mkMetal = (key, color = 0x101726, metalness = 0.86, roughness = 0.28) =>
      registerMat(
        key,
        new THREE.MeshStandardMaterial({ color, metalness, roughness, transparent: true, opacity: 1 }),
        0
      );

    const mkGlow = (key, hex, baseEmissive = 1.35) =>
      registerMat(
        key,
        new THREE.MeshStandardMaterial({
          color: hex,
          emissive: hex,
          emissiveIntensity: baseEmissive,
          roughness: 0.2,
          transparent: true,
          opacity: 1,
        }),
        baseEmissive
      );

    const root = new THREE.Group();
    scene.add(root);

    // ── 1. Outer Core Structure (contact) ─────────────────────────────────────
    const coreStructure = new THREE.Group();
    const frameMat = mkMetal("contact", 0x0a0f1a, 0.88, 0.3);
    const backTray = new THREE.Mesh(new THREE.BoxGeometry(2.68, 2.96, 0.08), frameMat);
    backTray.position.set(0, 0.17, -0.78);
    coreStructure.add(backTray);
    const bottomPlate = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.12, 1.92), frameMat);
    bottomPlate.position.set(0, -1.32, 0.12);
    coreStructure.add(bottomPlate);
    const rearWall = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.96, 1.9), frameMat);
    rearWall.position.set(-1.32, 0.17, 0.12);
    coreStructure.add(rearWall);
    [1.0, -0.78].forEach((pz) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.06, 0.14), frameMat);
      pillar.position.set(1.32, 0.17, pz);
      coreStructure.add(pillar);
    });
    // Mounting elements
    const mountingBrackets = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.14, 0.5), frameMat);
      br.position.set(-1.26, -0.55 + i * 0.2, -0.1);
      mountingBrackets.add(br);
    }
    coreStructure.add(mountingBrackets);
    tagGroupMeshes(coreStructure, "contact");
    addHitBox(coreStructure, "contact", 1.2, 2.4, 1.6, -1.2, 0.2, 0);
    componentRegistry.contact.group = coreStructure;
    componentRegistry.contact.anchorLocal.set(-1.38, 1.12, -0.35);
    componentRegistry.contact.zoomCamPos.set(-2.3, 0.9, 2.35);
    componentRegistry.contact.zoomLookOffset.set(-0.9, 0.2, -0.3);
    root.add(coreStructure);

    // ── 2. Top Panel (part of Cooling/Journey separation) ──────────────────────
    const topPanel = new THREE.Group();
    const topMat = mkMetal("journey", 0x0c1220, 0.85, 0.3);
    const topMesh = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.1, 1.92), topMat);
    topMesh.position.set(0, 1.67, 0.12);
    topPanel.add(topMesh);
    tagGroupMeshes(topPanel, "journey");
    root.add(topPanel);

    // ── 3. Front Transparent Panel (achievements) ─────────────────────────────
    const frontGlass = new THREE.Group();
    const frontGlassMat = registerMat(
      "achievements",
      new THREE.MeshPhysicalMaterial({
        color: 0x0f172a,
        transparent: true,
        opacity: 0.28,
        roughness: 0.06,
        metalness: 0.12,
        clearcoat: 1.0,
        side: THREE.DoubleSide,
      }),
      0
    );
    const frontPane = new THREE.Mesh(new THREE.PlaneGeometry(1.74, 2.86), frontGlassMat);
    frontPane.rotation.y = Math.PI / 2;
    frontPane.position.set(1.35, 0.17, 0.11);
    frontGlass.add(frontPane);
    const frontEdgeGlow = mkGlow("achievements", 0x22d3ee, 1.45);
    const frontStrip = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.86, 0.035), frontEdgeGlow);
    frontStrip.position.set(1.38, 0.17, 1.01);
    frontGlass.add(frontStrip);
    tagGroupMeshes(frontGlass, "achievements");
    addHitBox(frontGlass, "achievements", 0.45, 2.8, 1.8, 1.35, 0.17, 0.12);
    componentRegistry.achievements.group = frontGlass;
    componentRegistry.achievements.anchorLocal.set(1.42, 0.35, 0.85);
    componentRegistry.achievements.zoomCamPos.set(3.2, 0.45, 2.5);
    componentRegistry.achievements.zoomLookOffset.set(1.45, 0.2, 0.15);
    root.add(frontGlass);

    // ── 4. Side Transparent Panel ─────────────────────────────────────────────
    const sideGlass = new THREE.Group();
    const sideGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1222,
      transparent: true,
      opacity: 0.25,
      roughness: 0.06,
      metalness: 0.14,
      clearcoat: 1.0,
      side: THREE.DoubleSide,
    });
    const sidePane = new THREE.Mesh(new THREE.PlaneGeometry(2.54, 2.86), sideGlassMat);
    sidePane.position.set(0.01, 0.18, 1.05);
    sideGlass.add(sidePane);
    root.add(sideGlass);

    // ── 5. Cooling Assembly: Radiator + Fans + Liquid Tubes (journey) ─────────
    const radiatorGroup = new THREE.Group();
    const radMat = mkMetal("journey", 0x0e1524, 0.82, 0.32);
    const radMesh = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.11, 0.78), radMat);
    radMesh.position.set(-0.05, 1.54, 0.02);
    radiatorGroup.add(radMesh);
    tagGroupMeshes(radiatorGroup, "journey");
    root.add(radiatorGroup);

    const topFansGroup = new THREE.Group();
    const frontFansGroup = new THREE.Group();
    const rearFanGroup = new THREE.Group();
    const fanRotors = [];
    const glowMaterials = [];

    for (let i = -1; i <= 1; i++) {
      const unit = createRotatorUnit(0.31, i === 0 ? 0x22d3ee : 0xa855f7, "journey");
      unit.group.rotation.x = Math.PI / 2;
      unit.group.position.set(i * 0.66 - 0.05, 1.4, 0.02);
      unit.materials.forEach((m, idx) => registerMat("journey", m, idx === 1 ? 1.2 : 0));
      glowMaterials.push(unit.rgbMat);
      topFansGroup.add(unit.group);
      fanRotors.push({ rotor: unit.rotor, speed: 0.08 });
    }
    for (let i = -1; i <= 1; i++) {
      const unit = createRotatorUnit(0.34, i % 2 === 0 ? 0x22d3ee : 0x3b82f6, "journey");
      unit.group.rotation.y = Math.PI / 2;
      unit.group.position.set(1.18, 0.32 + i * 0.76, 0.12);
      unit.materials.forEach((m, idx) => registerMat("journey", m, idx === 1 ? 1.2 : 0));
      glowMaterials.push(unit.rgbMat);
      frontFansGroup.add(unit.group);
      fanRotors.push({ rotor: unit.rotor, speed: 0.075 });
    }
    const rearUnit = createRotatorUnit(0.34, 0x22d3ee, "journey");
    rearUnit.group.rotation.y = Math.PI / 2;
    rearUnit.group.position.set(-1.22, 0.72, -0.18);
    rearUnit.materials.forEach((m, idx) => registerMat("journey", m, idx === 1 ? 1.2 : 0));
    glowMaterials.push(rearUnit.rgbMat);
    rearFanGroup.add(rearUnit.group);
    fanRotors.push({ rotor: rearUnit.rotor, speed: 0.09 });
    root.add(topFansGroup, frontFansGroup, rearFanGroup);

    addHitBox(topFansGroup, "journey", 2.2, 0.55, 0.9, -0.05, 1.45, 0.02);
    componentRegistry.journey.group = topFansGroup;
    componentRegistry.journey.anchorLocal.set(-0.05, 1.58, 0.15);
    componentRegistry.journey.zoomCamPos.set(0.3, 2.25, 2.45);
    componentRegistry.journey.zoomLookOffset.set(-0.05, 1.45, 0.05);

    const liquidTubes = new THREE.Group();
    const tubeMat = mkMetal("journey", 0x111827, 0.3, 0.65);
    [0.04, -0.04].forEach((yOff, idx) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.04, 0.55 + yOff, -0.36),
        new THREE.Vector3(0.45, 0.62 + yOff, -0.02),
        new THREE.Vector3(0.82, 1.02 + yOff, 0.12),
        new THREE.Vector3(0.74 + idx * 0.08, 1.42, 0.05),
      ]);
      liquidTubes.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.032, 10, false), tubeMat));
    });
    tagGroupMeshes(liquidTubes, "journey");
    root.add(liquidTubes);

    // ── 6. Main System Board (experience) ─────────────────────────────────────
    const motherboard = new THREE.Group();
    motherboard.position.set(-0.08, 0.25, -0.64);
    const pcbMat = mkMetal("experience", 0x090d16, 0.55, 0.5);
    motherboard.add(new THREE.Mesh(new THREE.BoxGeometry(1.92, 2.08, 0.05), pcbMat));

    const traceMat = registerMat(
      "experience",
      new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.78 }),
      0.8
    );
    const tracePts = [
      new THREE.Vector3(-0.35, 0.15, 0.032),
      new THREE.Vector3(-0.35, -0.35, 0.032),
      new THREE.Vector3(-0.35, -0.35, 0.032),
      new THREE.Vector3(0.45, -0.75, 0.032),
      new THREE.Vector3(-0.55, -0.1, 0.032),
      new THREE.Vector3(0.32, -0.58, 0.032),
    ];
    motherboard.add(
      new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tracePts), traceMat)
    );
    const vrmMat = mkMetal("experience", 0x151e30, 0.85, 0.28);
    const vrmLeft = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.05, 0.22), vrmMat);
    vrmLeft.position.set(-0.72, 0.38, 0.12);
    motherboard.add(vrmLeft);
    const chipset = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.44, 0.1), vrmMat);
    chipset.position.set(0.55, -0.72, 0.07);
    motherboard.add(chipset);
    tagGroupMeshes(motherboard, "experience");
    addHitBox(motherboard, "experience", 1.95, 2.1, 0.25, 0, 0, 0.06);
    componentRegistry.experience.group = motherboard;
    componentRegistry.experience.anchorLocal.set(-0.65, -0.18, 0.18);
    componentRegistry.experience.zoomCamPos.set(-0.6, 0.15, 1.45);
    componentRegistry.experience.zoomLookOffset.set(-0.15, 0.1, -0.64);
    root.add(motherboard);

    // ── 7. Processor Silicon + Thermal Cooling Block (about) ──────────────────
    const processor = new THREE.Group();
    processor.position.set(-0.22, 0.59, -0.57);
    const subMat = mkMetal("about", 0x0f766e, 0.45, 0.45);
    processor.add(new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.36, 0.03), subMat));
    const ihsMat = mkMetal("about", 0x94a3b8, 0.92, 0.18);
    const ihs = new THREE.Mesh(new THREE.BoxGeometry(0.27, 0.27, 0.035), ihsMat);
    ihs.position.z = 0.03;
    processor.add(ihs);
    const dieGlow = mkGlow("about", 0x22d3ee, 1.55);
    glowMaterials.push(dieGlow);
    const dieCore = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.13, 0.015), dieGlow);
    dieCore.position.z = 0.052;
    processor.add(dieCore);
    tagGroupMeshes(processor, "about");
    root.add(processor);

    const coolingBlock = new THREE.Group();
    coolingBlock.position.set(-0.22, 0.59, -0.44);
    const blockMetal = mkMetal("about", 0x0b101b, 0.88, 0.22);
    const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.16, 36), blockMetal);
    pump.rotation.x = Math.PI / 2;
    coolingBlock.add(pump);
    const cRing1 = mkGlow("about", 0x22d3ee, 1.65);
    const cRing2 = mkGlow("about", 0xa855f7, 1.55);
    glowMaterials.push(cRing1, cRing2);
    const ringMesh1 = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.015, 12, 48), cRing1);
    ringMesh1.position.z = 0.088;
    coolingBlock.add(ringMesh1);
    const ringMesh2 = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.012, 10, 36), cRing2);
    ringMesh2.position.z = 0.092;
    coolingBlock.add(ringMesh2);
    tagGroupMeshes(coolingBlock, "about");
    addHitBox(coolingBlock, "about", 0.7, 0.7, 0.55, 0, 0, 0);
    componentRegistry.about.group = coolingBlock;
    componentRegistry.about.anchorLocal.set(-0.22, 0.34, 0.14);
    componentRegistry.about.zoomCamPos.set(-0.1, 0.92, 1.28);
    componentRegistry.about.zoomLookOffset.set(-0.22, 0.68, -0.2);
    root.add(coolingBlock);

    // ── 8. Memory Modules x4 (projects) ───────────────────────────────────────
    const ramModules = [];
    const ramMetal = mkMetal("projects", 0x151d2e, 0.85, 0.28);
    const ramCyan = mkGlow("projects", 0x22d3ee, 1.5);
    const ramPurple = mkGlow("projects", 0xa855f7, 1.5);
    glowMaterials.push(ramCyan, ramPurple);

    const ramAnchorGroup = new THREE.Group();
    ramAnchorGroup.position.set(0.4, 0.59, -0.5);
    addHitBox(ramAnchorGroup, "projects", 0.52, 0.85, 0.45, 0, 0.1, 0.05);
    componentRegistry.projects.group = ramAnchorGroup;
    componentRegistry.projects.anchorLocal.set(0.38, 0.62, 0.16);
    componentRegistry.projects.zoomCamPos.set(0.75, 0.98, 1.2);
    componentRegistry.projects.zoomLookOffset.set(0.42, 0.85, -0.2);
    root.add(ramAnchorGroup);

    for (let i = 0; i < 4; i++) {
      const stick = new THREE.Group();
      const basePos = new THREE.Vector3((i - 1.5) * 0.095, 0, 0);
      stick.position.copy(basePos);
      stick.add(new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.62, 0.18), ramMetal));
      const diff = new THREE.Mesh(
        new THREE.BoxGeometry(0.032, 0.6, 0.035),
        i % 2 === 0 ? ramCyan : ramPurple
      );
      diff.position.z = 0.1;
      stick.add(diff);
      tagGroupMeshes(stick, "projects");
      ramAnchorGroup.add(stick);
      ramModules.push({ group: stick, basePos });
    }

    // ── 9. Horizontal Compute Card (skills) ───────────────────────────────────
    const graphicsCard = new THREE.Group();
    const gpuBasePos = new THREE.Vector3(-0.14, -0.22, -0.02);
    graphicsCard.position.copy(gpuBasePos);
    const gpuBodyMat = mkMetal("skills", 0x111827, 0.88, 0.26);
    graphicsCard.add(new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.22, 0.64), gpuBodyMat));
    const gpuGlowBar = mkGlow("skills", 0x3b82f6, 1.6);
    glowMaterials.push(gpuGlowBar);
    const barMesh = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.034, 0.026), gpuGlowBar);
    barMesh.position.set(-0.04, 0.04, 0.33);
    graphicsCard.add(barMesh);
    for (let i = -1; i <= 1; i++) {
      const u = createRotatorUnit(0.2, i === 0 ? 0xa855f7 : 0x22d3ee, "skills");
      u.group.rotation.x = Math.PI / 2;
      u.group.position.set(i * 0.46, -0.125, 0.02);
      u.materials.forEach((m, idx) => registerMat("skills", m, idx === 1 ? 1.2 : 0));
      glowMaterials.push(u.rgbMat);
      graphicsCard.add(u.group);
      fanRotors.push({ rotor: u.rotor, speed: 0.12 });
    }
    tagGroupMeshes(graphicsCard, "skills");
    addHitBox(graphicsCard, "skills", 1.7, 0.45, 0.82, 0, 0, 0.05);
    componentRegistry.skills.group = graphicsCard;
    componentRegistry.skills.anchorLocal.set(-0.55, 0.16, 0.38);
    componentRegistry.skills.zoomCamPos.set(0.25, -0.02, 2.35);
    componentRegistry.skills.zoomLookOffset.set(-0.35, -0.22, 0.95);
    root.add(graphicsCard);

    // ── 10. Lower Power Unit & Internal Cables (education) ────────────────────
    const powerUnit = new THREE.Group();
    const psuMat = mkMetal("education", 0x111827, 0.84, 0.3);
    const shroud = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.56, 1.56), psuMat);
    shroud.position.set(-0.05, -0.96, 0.08);
    powerUnit.add(shroud);
    const psuGlow = mkGlow("education", 0x22d3ee, 1.5);
    glowMaterials.push(psuGlow);
    const psuRail = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.028, 0.025), psuGlow);
    psuRail.position.set(-0.15, -0.78, 0.88);
    powerUnit.add(psuRail);

    const internalCables = new THREE.Group();
    const cableMat = mkMetal("education", 0x0f172a, 0.3, 0.7);
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.8, 0.57, -0.54),
      new THREE.Vector3(1.04, 0.5, -0.34),
      new THREE.Vector3(1.06, 0.12, -0.52),
      new THREE.Vector3(0.95, -0.55, -0.68),
    ]);
    internalCables.add(
      new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 24, 0.048, 10, false), cableMat)
    );
    tagGroupMeshes(powerUnit, "education");
    tagGroupMeshes(internalCables, "education");
    addHitBox(powerUnit, "education", 2.45, 0.7, 1.65, -0.05, -0.96, 0.08);
    componentRegistry.education.group = powerUnit;
    componentRegistry.education.anchorLocal.set(-0.45, -0.96, 0.92);
    componentRegistry.education.zoomCamPos.set(-0.45, -1.0, 2.35);
    componentRegistry.education.zoomLookOffset.set(-0.2, -1.45, 0.25);
    root.add(powerUnit, internalCables);

    // ── Mechanical Explosion Proxy (driven purely by GSAP timeline) ────────────
    const exp = {
      anticipation: 0,
      frontGlass: 0,
      sideGlass: 0,
      topPanel: 0,
      fans: 0,
      radiator: 0,
      tubes: 0,
      coolingBlock: 0,
      processor: 0,
      ram: 0,
      gpu: 0,
      motherboard: 0,
      psu: 0,
      cables: 0,
      lightBoost: 0,
    };

    const spreadScale = isMobile ? 0.78 : 1.0;

    const buildExplosionTimeline = () => {
      timelineRef.current?.kill();
      const tl = gsap.timeline({
        onStart: () => onExplodeStart?.(),
        onComplete: () => onExplodeComplete?.(),
      });

      // Staggered mechanical disassembly across all 13 component movements
      tl.to(
        camState,
        {
          px: isMobile ? 0.2 : 2.95,
          py: isMobile ? 1.05 : 1.02,
          pz: explodedCamZ,
          lx: 0,
          ly: isMobile ? 0.58 : 0.18,
          duration: 2.35,
          ease: "power3.inOut",
        },
        0
      )
        .to(exp, { frontGlass: 1, duration: 0.9, ease: "power3.out" }, 0.0)
        .to(exp, { sideGlass: 1, duration: 0.9, ease: "power3.out" }, 0.12)
        .to(exp, { topPanel: 1, duration: 0.9, ease: "power3.out" }, 0.22)
        .to(exp, { fans: 1, duration: 1.0, ease: "power2.out" }, 0.35)
        .to(exp, { radiator: 1, duration: 1.0, ease: "power2.out" }, 0.45)
        .to(exp, { tubes: 1, duration: 0.95, ease: "power2.inOut" }, 0.62)
        .to(exp, { ram: 1, duration: 1.05, ease: "power3.out" }, 0.76)
        .to(exp, { coolingBlock: 1, duration: 0.95, ease: "power3.out" }, 0.92)
        .to(exp, { processor: 1, duration: 0.85, ease: "power2.out" }, 1.12)
        .to(exp, { gpu: 1, duration: 1.05, ease: "power3.out" }, 1.24)
        .to(exp, { motherboard: 1, duration: 0.95, ease: "power2.out" }, 1.42)
        .to(exp, { psu: 1, duration: 1.0, ease: "power3.out" }, 1.56)
        .to(exp, { cables: 1, duration: 0.95, ease: "power2.out" }, 1.72);

      timelineRef.current = tl;
    };

    const runIntroSequence = () => {
      timelineRef.current?.kill();
      const intro = gsap.timeline();

      if (reducedMotion) {
        Object.keys(exp).forEach((k) => {
          exp[k] = k === "anticipation" ? 0 : 1;
        });
        camState.px = isMobile ? 0.2 : 2.95;
        camState.py = isMobile ? 1.05 : 1.02;
        camState.pz = explodedCamZ;
        camState.lx = 0;
        camState.ly = isMobile ? 0.58 : 0.18;
        onExplodeComplete?.();
        return;
      }

      // 0–2s: Subtle cinematic push-in on complete assembled object
      intro.to(
        camState,
        {
          px: isMobile ? 0.22 : 2.05,
          py: isMobile ? 0.72 : 0.56,
          pz: baseCamZ - 0.52,
          duration: 2.0,
          ease: "power2.inOut",
        },
        0
      );

      // 2–4s: Internal illumination intensifies + subtle mechanical anticipation
      intro.to(exp, { lightBoost: 1, duration: 2.0, ease: "sine.inOut" }, 2.0);
      intro.to(exp, { anticipation: 1, duration: 1.8, ease: "power1.inOut" }, 2.2);

      // Exactly at 5.0s: trigger complete mechanical explosion
      intro.call(() => buildExplosionTimeline(), null, 5.0);
      timelineRef.current = intro;
    };

    const runReassembly = () => {
      timelineRef.current?.kill();
      const tl = gsap.timeline({
        onComplete: () => onReassembleComplete?.(),
      });
      tl.to(
        exp,
        {
          anticipation: 0,
          frontGlass: 0,
          sideGlass: 0,
          topPanel: 0,
          fans: 0,
          radiator: 0,
          tubes: 0,
          coolingBlock: 0,
          processor: 0,
          ram: 0,
          gpu: 0,
          motherboard: 0,
          psu: 0,
          cables: 0,
          duration: 1.35,
          ease: "power3.inOut",
        },
        0
      ).to(
        camState,
        {
          px: isMobile ? 0.35 : 2.35,
          py: isMobile ? 0.85 : 0.72,
          pz: baseCamZ,
          lx: isMobile ? 0 : -0.18,
          ly: isMobile ? 0.62 : 0.14,
          lz: 0,
          fov: isMobile ? 50 : 42,
          duration: 1.35,
          ease: "power3.inOut",
        },
        0
      );
      timelineRef.current = tl;
    };

    const runComponentZoom = (key) => {
      const reg = componentRegistry[key];
      if (!reg) return;
      timelineRef.current?.kill();

      const worldCenter = new THREE.Vector3();
      reg.group.getWorldPosition(worldCenter);
      const tgtLook = worldCenter.clone().add(reg.zoomLookOffset);

      const tl = gsap.timeline();
      tl.to(
        camState,
        {
          px: reg.zoomCamPos.x,
          py: reg.zoomCamPos.y,
          pz: reg.zoomCamPos.z + (isMobile ? 1.1 : 0),
          lx: tgtLook.x,
          ly: tgtLook.y,
          lz: tgtLook.z,
          fov: 36,
          duration: 1.05,
          ease: "power3.inOut",
        },
        0
      );
      timelineRef.current = tl;
    };

    controlsRef.current = {
      runIntroSequence,
      buildExplosionTimeline,
      runReassembly,
      runComponentZoom,
    };

    // Start 5s intro timeline immediately when mounted in ASSEMBLED_INTRO
    if (stageRef.current === "ASSEMBLED_INTRO") {
      runIntroSequence();
    }

    // ── Raycasting & Mouse Parallax ───────────────────────────────────────────
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let mouseX = 0;
    let mouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const allHitMeshes = Object.values(componentRegistry).flatMap((r) => r.hitMeshes);

    const pickComponent = (clientX, clientY) => {
      if (stageRef.current !== "EXPLODED_INTERACTIVE") return null;
      pointerNdc.x = (clientX / window.innerWidth) * 2 - 1;
      pointerNdc.y = -(clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(allHitMeshes, false);
      return hits.length > 0 ? hits[0].object.userData.componentKey : null;
    };

    const onPointerMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1;

      const hitKey = pickComponent(e.clientX, e.clientY);
      if (hitKey !== hoveredRef.current) {
        hoveredRef.current = hitKey;
        setHoveredKey(hitKey);
        document.body.style.cursor = hitKey ? "pointer" : "";
      }
    };

    const onPointerDown = (e) => {
      if (stageRef.current !== "EXPLODED_INTERACTIVE") return;
      // Ignore clicks on UI buttons/links
      if (e.target.closest("button, a, input, textarea, [data-ui-interactive='true']")) {
        return;
      }
      const hitKey = pickComponent(e.clientX, e.clientY);
      if (hitKey) {
        onSelectComponent?.(hitKey);
      }
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("resize", onResize);

    // ── Frame Loop (Transforms, Lighting, Raycast Highlight, Screen Projection) ─
    let rafId = 0;
    const clock = new THREE.Clock();
    const projVec = new THREE.Vector3();
    const curDim = {};
    COMPONENT_SECTIONS.forEach((c) => {
      curDim[c.key] = 1;
    });

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!reducedMotion) {
        smoothMouseX += (mouseX - smoothMouseX) * 0.05;
        smoothMouseY += (mouseY - smoothMouseY) * 0.05;
        const speedMul = 1 + exp.lightBoost * 0.45;
        fanRotors.forEach((f) => {
          f.rotor.rotation.z -= f.speed * speedMul;
        });
        particles.rotation.y = t * 0.018;
      }

      // Apply anticipation + 13 independent component transforms
      const ant = exp.anticipation * 0.035;
      frontGlass.position.set(exp.frontGlass * 1.15 * spreadScale + ant, 0, exp.frontGlass * 0.25 * spreadScale);
      sideGlass.position.set(0, 0, exp.sideGlass * 1.48 * spreadScale + ant);
      sideGlassMat.opacity = 0.25 * (1 - exp.sideGlass * 0.55);
      topPanel.position.set(0, exp.topPanel * 0.98 * spreadScale + ant, 0);

      topFansGroup.position.set(0, exp.fans * 0.46 * spreadScale, 0);
      frontFansGroup.position.set(exp.fans * 0.68 * spreadScale, 0, 0);
      rearFanGroup.position.set(-exp.fans * 0.65 * spreadScale, 0, 0);
      radiatorGroup.position.set(0, exp.radiator * 0.74 * spreadScale, 0);
      liquidTubes.position.set(0, exp.tubes * 0.16 * spreadScale, exp.tubes * 0.52 * spreadScale);

      coolingBlock.position.set(
        -0.22,
        0.59 + exp.coolingBlock * 0.44 * spreadScale,
        -0.44 + exp.coolingBlock * 0.8 * spreadScale
      );
      processor.position.set(-0.22, 0.59, -0.57 + exp.processor * 0.24 * spreadScale);

      ramModules.forEach((m, idx) => {
        const local = Math.min(Math.max((exp.ram - idx * 0.06) / 0.82, 0), 1);
        m.group.position.y = m.basePos.y + local * 0.54 * spreadScale;
        m.group.position.z = m.basePos.z + local * 0.26 * spreadScale;
      });

      graphicsCard.position.set(
        gpuBasePos.x - exp.gpu * 0.34 * spreadScale,
        gpuBasePos.y - exp.gpu * 0.08 * spreadScale,
        gpuBasePos.z + exp.gpu * 1.18 * spreadScale
      );

      motherboard.position.set(-0.08, 0.25, -0.64 - exp.motherboard * 0.38 * spreadScale);

      powerUnit.position.set(
        -exp.psu * 0.24 * spreadScale,
        -exp.psu * 0.56 * spreadScale,
        exp.psu * 0.22 * spreadScale
      );
      internalCables.position.set(
        exp.cables * 0.52 * spreadScale,
        0,
        exp.cables * 0.34 * spreadScale
      );
      coreStructure.position.set(
        -exp.cables * 0.22 * spreadScale,
        0,
        -exp.cables * 0.22 * spreadScale
      );
      mountingBrackets.position.set(-exp.cables * 0.45 * spreadScale, 0, 0);

      // Lighting ramp (2–4s anticipation boost) + hover focus dimming
      cyanRim.intensity = 2.8 + exp.lightBoost * 2.8;
      purpleRim.intensity = 2.4 + exp.lightBoost * 2.5;
      blueFill.intensity = 2.2 + exp.lightBoost * 2.4;

      const focusKey = selectedRef.current || hoveredRef.current;
      COMPONENT_SECTIONS.forEach(({ key }) => {
        const reg = componentRegistry[key];
        if (!reg) return;
        const targetFactor = !focusKey ? 1 : focusKey === key ? 1.45 : 0.42;
        curDim[key] += (targetFactor - curDim[key]) * 0.14;
        const f = curDim[key];
        reg.materials.forEach(({ mat, baseEmissive, baseOpacity }) => {
          if ("emissiveIntensity" in mat) {
            mat.emissiveIntensity = (baseEmissive + exp.lightBoost * 0.55) * f;
          }
          if (mat.transparent) {
            mat.opacity = Math.min(baseOpacity * (focusKey && focusKey !== key ? 0.52 : 1), 1);
          }
        });
      });

      // Camera update with gentle parallax (disabled during cinematic zoom)
      const isZooming =
        stageRef.current === "COMPONENT_SELECTED" || stageRef.current === "CINEMATIC_ZOOM";
      const parallax = reducedMotion || isZooming ? 0 : 0.16;
      camera.position.set(
        camState.px + smoothMouseX * parallax,
        camState.py + smoothMouseY * parallax * 0.6,
        camState.pz
      );
      camera.lookAt(camState.lx, camState.ly, camState.lz);
      if (Math.abs(camera.fov - camState.fov) > 0.05) {
        camera.fov = camState.fov;
        camera.updateProjectionMatrix();
      }

      renderer.render(scene, camera);

      // Project 3D component anchors into screen-space HTML/CSS labels with collision avoidance
      const showLabels = stageRef.current === "EXPLODED_INTERACTIVE";
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const mobileNow = vw < 768;
      const heroCardEl = document.getElementById("hero-intro-card");
      const heroRect = heroCardEl ? heroCardEl.getBoundingClientRect() : null;

      const boxes = [];
      COMPONENT_SECTIONS.forEach(({ key }) => {
        const el = labelRefs.current[key];
        const reg = componentRegistry[key];
        if (!el || !reg?.group) return;

        if (!showLabels) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }

        projVec.copy(reg.anchorLocal);
        reg.group.localToWorld(projVec);
        projVec.project(camera);

        if (projVec.z > 1) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }

        const w = el.offsetWidth || 120;
        const h = el.offsetHeight || 28;
        const halfW = w * 0.5 + 8;
        const halfH = h * 0.5 + 6;
        const minY = mobileNow && heroRect ? Math.max(heroRect.bottom + 14 + halfH, 74) : 74;
        const maxY = vh - (mobileNow ? 58 : 64) - halfH;

        let x = Math.min(Math.max((projVec.x * 0.5 + 0.5) * vw, halfW), vw - halfW);
        let y = Math.min(Math.max((-projVec.y * 0.5 + 0.5) * vh, minY), maxY);

        // Keep desktop labels clear of the top-left hero identity card
        if (!mobileNow && heroRect) {
          const pad = 12;
          if (
            x - halfW < heroRect.right + pad &&
            x + halfW > heroRect.left - pad &&
            y - halfH < heroRect.bottom + pad &&
            y + halfH > heroRect.top - pad
          ) {
            x = Math.min(heroRect.right + halfW + pad, vw - halfW);
          }
        }

        boxes.push({ el, x, y, halfW, halfH, minY, maxY });
      });

      // Multi-pass relaxation solver so labels never overlap each other on any screen size
      if (boxes.length > 1) {
        const minGap = mobileNow ? 12 : 10;
        for (let iter = 0; iter < 10; iter++) {
          for (let i = 0; i < boxes.length; i++) {
            for (let j = i + 1; j < boxes.length; j++) {
              const a = boxes[i];
              const b = boxes[j];
              const overlapX = a.halfW + b.halfW + minGap - Math.abs(a.x - b.x);
              const overlapY = a.halfH + b.halfH + minGap - Math.abs(a.y - b.y);
              if (overlapX > 0 && overlapY > 0) {
                if (overlapY <= overlapX) {
                  const push = overlapY * 0.6;
                  if (a.y <= b.y) {
                    a.y -= push;
                    b.y += push;
                  } else {
                    a.y += push;
                    b.y -= push;
                  }
                } else {
                  const push = overlapX * 0.6;
                  if (a.x <= b.x) {
                    a.x -= push;
                    b.x += push;
                  } else {
                    a.x += push;
                    b.x -= push;
                  }
                }
                a.x = Math.min(Math.max(a.x, a.halfW), vw - a.halfW);
                b.x = Math.min(Math.max(b.x, b.halfW), vw - b.halfW);
                a.y = Math.min(Math.max(a.y, a.minY), a.maxY);
                b.y = Math.min(Math.max(b.y, b.minY), b.maxY);
              }
            }
          }
        }

        boxes.forEach(({ el, x, y }) => {
          el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
          el.style.opacity = "1";
          el.style.pointerEvents = "auto";
        });
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      timelineRef.current?.kill();
      document.body.style.cursor = "";
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("resize", onResize);
      if (container && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      particleTex.dispose();
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [
    reducedMotion,
    onExplodeStart,
    onExplodeComplete,
    onReassembleComplete,
    onSelectComponent,
    onWebGLError,
  ]);

  // Trigger component zoom when selectedKey changes
  useEffect(() => {
    if (selectedKey && (stage === "COMPONENT_SELECTED" || stage === "CINEMATIC_ZOOM")) {
      controlsRef.current?.runComponentZoom(selectedKey);
    }
  }, [selectedKey, stage]);

  // Trigger manual/auto re-explosion
  useEffect(() => {
    if (explosionTrigger > 0) {
      controlsRef.current?.buildExplosionTimeline();
    }
  }, [explosionTrigger]);

  // Trigger reassembly when returning Home
  useEffect(() => {
    if (reassembleTrigger > 0) {
      controlsRef.current?.runReassembly();
    }
  }, [reassembleTrigger]);

  const showLabels = stage === "EXPLODED_INTERACTIVE";

  return (
    <>
      <div
        className={`fixed inset-0 z-[2] pointer-events-none transition-opacity duration-500 ${
          active ? "opacity-100" : "opacity-0"
        }`}
      >
        <div ref={mountRef} className="w-full h-full pointer-events-none" aria-hidden="true" />
      </div>

      {/* Projected 3D Screen-Space Component Section Labels (above main content only when active & exploded) */}
      <div
        className={`pointer-events-none fixed inset-0 z-[25] transition-opacity duration-300 ${
          active && showLabels ? "opacity-100" : "opacity-0"
        }`}
      >
        {COMPONENT_SECTIONS.map((item) => {
          const isHover = hoveredKey === item.key;
          return (
            <button
              key={item.key}
              ref={(el) => {
                labelRefs.current[item.key] = el;
              }}
              type="button"
              data-ui-interactive="true"
              onMouseEnter={() => {
                hoveredRef.current = item.key;
                setHoveredKey(item.key);
              }}
              onMouseLeave={() => {
                hoveredRef.current = null;
                setHoveredKey(null);
              }}
              onClick={() => onSelectComponent?.(item.key)}
              tabIndex={showLabels ? 0 : -1}
              style={{ opacity: 0 }}
              className={`group fixed top-0 left-0 flex items-center gap-2 rounded-full px-3 py-1.5 sm:px-3.5 sm:py-1.5 transition-[opacity,border-color,background-color] duration-300 backdrop-blur-sm ${
                isHover
                  ? "border border-cyan-300/80 bg-[#050b18]/90 text-white shadow-[0_0_24px_rgba(34,211,238,0.45)]"
                  : "border border-cyan-400/30 bg-[#040812]/72 text-cyan-100 hover:border-cyan-300/70"
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full transition-transform ${
                  isHover
                    ? "bg-cyan-300 scale-125 shadow-[0_0_8px_#22d3ee]"
                    : "bg-cyan-400"
                }`}
              />
              <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.16em] whitespace-nowrap">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </>
  );
}
