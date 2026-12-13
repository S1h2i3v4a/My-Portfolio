import { useEffect, useRef } from "react";
import * as THREE from "three";

const CAMERA_LANDMARKS = [
  { t: 0.0, pos: [2.75, 0.72, 5.1], look: [-0.25, 0.2, 0.0], fov: 42 }, // 01 Hero
  { t: 0.16, pos: [0.24, 0.62, 1.5], look: [-0.2, 0.56, -0.34], fov: 43 }, // 02 About
  { t: 0.32, pos: [0.98, -0.08, 1.72], look: [-0.1, -0.22, 0.04], fov: 44 }, // 03 Skills
  { t: 0.46, pos: [1.05, 0.65, 1.45], look: [0.46, 0.56, -0.34], fov: 42 }, // 04 Projects
  { t: 0.6, pos: [-0.45, 0.16, 1.92], look: [0.05, 0.04, -0.52], fov: 45 }, // 05 Architecture
  { t: 0.78, pos: [3.25, 1.18, 5.65], look: [0.0, 0.15, 0.0], fov: 44 }, // 06-07 Exploded View
  { t: 1.0, pos: [-2.45, 0.68, 5.2], look: [0.2, 0.12, 0.0], fov: 42 }, // 08 Final Showcase
];

const easeInOutCubic = (x) =>
  x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);

const stageProgress = (val, start, end) =>
  easeInOutCubic(clamp01((val - start) / Math.max(end - start, 0.0001)));

function sampleCamera(progress) {
  const p = clamp01(progress);
  let a = CAMERA_LANDMARKS[0];
  let b = CAMERA_LANDMARKS[CAMERA_LANDMARKS.length - 1];
  for (let i = 0; i < CAMERA_LANDMARKS.length - 1; i++) {
    if (p >= CAMERA_LANDMARKS[i].t && p <= CAMERA_LANDMARKS[i + 1].t) {
      a = CAMERA_LANDMARKS[i];
      b = CAMERA_LANDMARKS[i + 1];
      break;
    }
  }
  const alpha = easeInOutCubic(clamp01((p - a.t) / Math.max(b.t - a.t, 0.0001)));
  const lerp = (u, v) => u + (v - u) * alpha;
  return {
    pos: [lerp(a.pos[0], b.pos[0]), lerp(a.pos[1], b.pos[1]), lerp(a.pos[2], b.pos[2])],
    look: [lerp(a.look[0], b.look[0]), lerp(a.look[1], b.look[1]), lerp(a.look[2], b.look[2])],
    fov: lerp(a.fov, b.fov),
  };
}

/**
 * Computes global explosion intensity (0 -> 1 across sections 05-07, reversing cleanly 1 -> 0 into section 08)
 * plus early panel open for interior fly-through (sections 02-05).
 */
function computeSeparationState(scrollProgress) {
  const p = clamp01(scrollProgress);
  const interiorOpen =
    p < 0.62
      ? stageProgress(p, 0.08, 0.18)
      : 1 - stageProgress(p, 0.88, 0.98);

  const explode =
    p < 0.84
      ? stageProgress(p, 0.56, 0.8)
      : 1 - stageProgress(p, 0.84, 0.97);

  return { interiorOpen, explode };
}

function createRotatorUnit(radius, ringHex) {
  const group = new THREE.Group();
  const housing = new THREE.Mesh(
    new THREE.TorusGeometry(radius, radius * 0.11, 12, 32),
    new THREE.MeshStandardMaterial({ color: 0x0b101b, metalness: 0.78, roughness: 0.34 })
  );
  group.add(housing);

  const rgbRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius * 0.87, radius * 0.052, 10, 32),
    new THREE.MeshStandardMaterial({
      color: ringHex,
      emissive: ringHex,
      emissiveIntensity: 1.55,
      roughness: 0.2,
    })
  );
  group.add(rgbRing);

  const rotor = new THREE.Group();
  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.24, radius * 0.24, radius * 0.14, 18),
    new THREE.MeshStandardMaterial({ color: 0x161f33, metalness: 0.85, roughness: 0.25 })
  );
  hub.rotation.x = Math.PI / 2;
  rotor.add(hub);

  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.55,
    roughness: 0.3,
    emissive: ringHex,
    emissiveIntensity: 0.22,
  });
  const bladeGeo = new THREE.BoxGeometry(radius * 0.16, radius * 0.56, 0.014);
  for (let i = 0; i < 7; i++) {
    const wrap = new THREE.Group();
    wrap.rotation.z = (i / 7) * Math.PI * 2;
    const blade = new THREE.Mesh(bladeGeo, bladeMat);
    blade.position.y = radius * 0.46;
    blade.rotation.y = 0.42;
    wrap.add(blade);
    rotor.add(wrap);
  }
  group.add(rotor);
  return { group, rotor };
}

export default function SpatialCore3D({
  progressRef,
  active,
  reducedMotion = false,
  onReady,
  onError,
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    if (!active) return;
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
      onError?.();
      return;
    }

    const isMobile = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x03050a);
    scene.fog = new THREE.FogExp2(0x03050a, 0.055);

    const camera = new THREE.PerspectiveCamera(
      42,
      window.innerWidth / window.innerHeight,
      0.08,
      60
    );

    // Lighting
    scene.add(new THREE.AmbientLight(0x94a3b8, 0.5));
    const key = new THREE.DirectionalLight(0xe0f2fe, 1.5);
    key.position.set(5, 7, 6);
    scene.add(key);

    const cyanPt = new THREE.PointLight(0x22d3ee, 4.2, 14);
    cyanPt.position.set(3.4, 2.2, 2.6);
    scene.add(cyanPt);

    const purplePt = new THREE.PointLight(0xa855f7, 3.8, 14);
    purplePt.position.set(-3.2, 1.2, 2.6);
    scene.add(purplePt);

    // Studio floor + turntable rings
    const floor = new THREE.Mesh(
      new THREE.CircleGeometry(14, 64),
      new THREE.MeshStandardMaterial({ color: 0x050811, metalness: 0.8, roughness: 0.28 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -1.46;
    scene.add(floor);

    const ringOuter = new THREE.Mesh(
      new THREE.TorusGeometry(2.7, 0.025, 16, 96),
      new THREE.MeshStandardMaterial({
        color: 0x22d3ee,
        emissive: 0x22d3ee,
        emissiveIntensity: 1.4,
      })
    );
    ringOuter.rotation.x = Math.PI / 2;
    ringOuter.position.y = -1.44;
    scene.add(ringOuter);

    const frameMat = new THREE.MeshStandardMaterial({
      color: 0x0b0f19,
      metalness: 0.85,
      roughness: 0.32,
    });
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x151d2e,
      metalness: 0.82,
      roughness: 0.28,
    });
    const cyanMat = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x22d3ee,
      emissiveIntensity: 1.75,
    });
    const purpleMat = new THREE.MeshStandardMaterial({
      color: 0xa855f7,
      emissive: 0xa855f7,
      emissiveIntensity: 1.65,
    });
    const tubeMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.65,
      metalness: 0.25,
    });

    const assemblyRoot = new THREE.Group();
    scene.add(assemblyRoot);

    // 1. Outer Enclosure Frame
    const outerFrame = new THREE.Group();
    const backTray = new THREE.Mesh(new THREE.BoxGeometry(2.68, 2.96, 0.08), frameMat);
    backTray.position.set(0, 0.17, -0.78);
    outerFrame.add(backTray);
    const bottomPlate = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.12, 1.92), frameMat);
    bottomPlate.position.set(0, -1.32, 0.12);
    outerFrame.add(bottomPlate);
    const rearWall = new THREE.Mesh(new THREE.BoxGeometry(0.1, 2.96, 1.9), frameMat);
    rearWall.position.set(-1.32, 0.17, 0.12);
    outerFrame.add(rearWall);
    [1.0, -0.78].forEach((pz) => {
      const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.06, 0.14), frameMat);
      pillar.position.set(1.32, 0.17, pz);
      outerFrame.add(pillar);
    });
    assemblyRoot.add(outerFrame);

    // 2. Top Cover Panel (Stage 2-3 lifts +Y)
    const topPanel = new THREE.Group();
    const topMesh = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.1, 1.92), frameMat);
    topMesh.position.set(0, 1.67, 0.12);
    topPanel.add(topMesh);
    assemblyRoot.add(topPanel);

    // 3. Front Transparent Panel (Stage 2 moves +X)
    const frontGlass = new THREE.Group();
    const frontGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.25,
      roughness: 0.08,
      metalness: 0.1,
      side: THREE.DoubleSide,
    });
    const frontPane = new THREE.Mesh(new THREE.PlaneGeometry(1.74, 2.86), frontGlassMat);
    frontPane.rotation.y = Math.PI / 2;
    frontPane.position.set(1.35, 0.17, 0.11);
    frontGlass.add(frontPane);
    const frontBezel = new THREE.Mesh(new THREE.BoxGeometry(0.03, 2.86, 0.03), cyanMat);
    frontBezel.position.set(1.38, 0.17, 1.01);
    frontGlass.add(frontBezel);
    assemblyRoot.add(frontGlass);

    // 4. Side Transparent Panel (Stage 2 moves +Z outward)
    const sideGlass = new THREE.Group();
    const sideGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1222,
      transparent: true,
      opacity: 0.26,
      roughness: 0.06,
      metalness: 0.15,
      side: THREE.DoubleSide,
    });
    const sidePane = new THREE.Mesh(new THREE.PlaneGeometry(2.54, 2.86), sideGlassMat);
    sidePane.position.set(0.01, 0.18, 1.05);
    sideGlass.add(sidePane);
    assemblyRoot.add(sideGlass);

    // 5. Radiator + 6. Cooling Rotors (Stage 3 lifts/separates cleanly)
    const radiatorGroup = new THREE.Group();
    const radMesh = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.11, 0.78), frameMat);
    radMesh.position.set(-0.05, 1.55, 0.02);
    radiatorGroup.add(radMesh);
    assemblyRoot.add(radiatorGroup);

    const topFansGroup = new THREE.Group();
    const frontFansGroup = new THREE.Group();
    const rearFanGroup = new THREE.Group();
    const fanRotors = [];

    for (let i = -1; i <= 1; i++) {
      const { group, rotor } = createRotatorUnit(0.31, i === 0 ? 0x22d3ee : 0xa855f7);
      group.rotation.x = Math.PI / 2;
      group.position.set(i * 0.66 - 0.05, 1.42, 0.02);
      topFansGroup.add(group);
      fanRotors.push({ rotor, speed: 0.08 });
    }
    for (let i = -1; i <= 1; i++) {
      const { group, rotor } = createRotatorUnit(0.34, i % 2 === 0 ? 0x22d3ee : 0x3b82f6);
      group.rotation.y = Math.PI / 2;
      group.position.set(1.18, 0.32 + i * 0.76, 0.12);
      frontFansGroup.add(group);
      fanRotors.push({ rotor, speed: 0.075 });
    }
    const rear = createRotatorUnit(0.34, 0x22d3ee);
    rear.group.rotation.y = Math.PI / 2;
    rear.group.position.set(-1.22, 0.72, -0.18);
    rearFanGroup.add(rear.group);
    fanRotors.push({ rotor: rear.rotor, speed: 0.09 });

    assemblyRoot.add(topFansGroup, frontFansGroup, rearFanGroup);

    // 7. Main System Board (Stage 8 shifts slightly -Z)
    const systemBoard = new THREE.Group();
    systemBoard.position.set(-0.08, 0.25, -0.64);
    const pcb = new THREE.Mesh(
      new THREE.BoxGeometry(1.92, 2.08, 0.05),
      new THREE.MeshStandardMaterial({ color: 0x090d16, metalness: 0.5, roughness: 0.55 })
    );
    systemBoard.add(pcb);

    const traceMat = new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.75 });
    const tracePts = [
      new THREE.Vector3(-0.35, 0.15, 0.032),
      new THREE.Vector3(-0.35, -0.35, 0.032),
      new THREE.Vector3(-0.35, -0.35, 0.032),
      new THREE.Vector3(0.45, -0.75, 0.032),
      new THREE.Vector3(-0.55, -0.1, 0.032),
      new THREE.Vector3(0.32, -0.58, 0.032),
    ];
    systemBoard.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(tracePts), traceMat));

    const vrmLeft = new THREE.Mesh(new THREE.BoxGeometry(0.34, 1.05, 0.22), metalMat);
    vrmLeft.position.set(-0.72, 0.38, 0.12);
    systemBoard.add(vrmLeft);
    const chipset = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.44, 0.1), metalMat);
    chipset.position.set(0.55, -0.72, 0.07);
    systemBoard.add(chipset);
    assemblyRoot.add(systemBoard);

    // 8. Core Processor Silicon Die (Revealed in Stage 6 when block lifts away)
    const processorChip = new THREE.Group();
    processorChip.position.set(-0.22, 0.59, -0.57);
    const substrate = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.34, 0.03),
      new THREE.MeshStandardMaterial({ color: 0x0f766e, metalness: 0.4, roughness: 0.5 })
    );
    processorChip.add(substrate);
    const ihs = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.26, 0.035),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.92, roughness: 0.18 })
    );
    ihs.position.z = 0.03;
    processorChip.add(ihs);
    const dieGlow = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.01), cyanMat);
    dieGlow.position.z = 0.05;
    processorChip.add(dieGlow);
    assemblyRoot.add(processorChip);

    // 9. Thermal Cooling Block (Stage 6 moves +Z off the processor)
    const thermalBlock = new THREE.Group();
    thermalBlock.position.set(-0.22, 0.59, -0.44);
    const pump = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.24, 0.16, 36),
      new THREE.MeshStandardMaterial({ color: 0x0b101b, metalness: 0.85, roughness: 0.22 })
    );
    pump.rotation.x = Math.PI / 2;
    thermalBlock.add(pump);
    const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.015, 12, 48), cyanMat);
    ring1.position.z = 0.088;
    thermalBlock.add(ring1);
    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.012, 10, 36), purpleMat);
    ring2.position.z = 0.092;
    thermalBlock.add(ring2);
    assemblyRoot.add(thermalBlock);

    // 10. Braided Liquid Tubes (Stage 4 separates +Z)
    const liquidTubes = new THREE.Group();
    [0.04, -0.04].forEach((yOff, idx) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.04, 0.55 + yOff, -0.36),
        new THREE.Vector3(0.45, 0.62 + yOff, -0.02),
        new THREE.Vector3(0.82, 1.02 + yOff, 0.12),
        new THREE.Vector3(0.74 + idx * 0.08, 1.46, 0.05),
      ]);
      liquidTubes.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 28, 0.032, 10, false), tubeMat));
    });
    assemblyRoot.add(liquidTubes);

    // 11. Memory Modules x4 (Stage 5 lifts staggered vertically & forward)
    const memorySticks = [];
    for (let i = 0; i < 4; i++) {
      const stick = new THREE.Group();
      const basePos = new THREE.Vector3(0.4 + (i - 1.5) * 0.095, 0.59, -0.5);
      stick.position.copy(basePos);
      stick.add(new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.62, 0.18), metalMat));
      const diffMat = i % 2 === 0 ? cyanMat : purpleMat;
      const diff = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.6, 0.035), diffMat);
      diff.position.z = 0.1;
      stick.add(diff);
      assemblyRoot.add(stick);
      memorySticks.push({ group: stick, basePos });
    }

    // 12. Horizontal Compute Card (Stage 7 separates horizontally outward)
    const computeCard = new THREE.Group();
    const computeBase = new THREE.Vector3(-0.14, -0.22, -0.02);
    computeCard.position.copy(computeBase);
    computeCard.add(
      new THREE.Mesh(
        new THREE.BoxGeometry(1.52, 0.22, 0.64),
        new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.85, roughness: 0.28 })
      )
    );
    const bar1 = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.032, 0.025), cyanMat);
    bar1.position.set(-0.04, 0.04, 0.33);
    computeCard.add(bar1);
    for (let i = -1; i <= 1; i++) {
      const { group, rotor } = createRotatorUnit(0.2, i === 0 ? 0xa855f7 : 0x22d3ee);
      group.rotation.x = Math.PI / 2;
      group.position.set(i * 0.46, -0.125, 0.02);
      computeCard.add(group);
      fanRotors.push({ rotor, speed: 0.12 });
    }
    assemblyRoot.add(computeCard);

    // 13. Power Unit & 14. Internal Cables (Stage 9 separates downward/outward)
    const powerUnit = new THREE.Group();
    const shroud = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.58, 1.6), metalMat);
    shroud.position.set(-0.05, -0.96, 0.08);
    powerUnit.add(shroud);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.028, 0.025), cyanMat);
    rail.position.set(-0.15, -0.78, 0.9);
    powerUnit.add(rail);
    assemblyRoot.add(powerUnit);

    const internalCables = new THREE.Group();
    const cableCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.8, 0.57, -0.54),
      new THREE.Vector3(1.04, 0.5, -0.34),
      new THREE.Vector3(1.06, 0.12, -0.52),
      new THREE.Vector3(0.95, -0.55, -0.68),
    ]);
    internalCables.add(
      new THREE.Mesh(new THREE.TubeGeometry(cableCurve, 24, 0.048, 10, false), tubeMat)
    );
    assemblyRoot.add(internalCables);

    // 15. Supporting Mounting Brackets (Stage 10 separates -X)
    const mountBrackets = new THREE.Group();
    for (let i = 0; i < 4; i++) {
      const br = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.16, 0.52), metalMat);
      br.position.set(-1.26, -0.55 + i * 0.22, -0.1);
      mountBrackets.add(br);
    }
    assemblyRoot.add(mountBrackets);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const onMouseMove = (e) => {
      targetMouseX = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("mousemove", onMouseMove, { passive: true });
    window.addEventListener("resize", onResize);

    const initCam = sampleCamera(progressRef.current || 0);
    camera.position.set(...initCam.pos);
    camera.lookAt(...initCam.look);
    onReady?.();

    let rafId = 0;
    const clock = new THREE.Clock();
    const curPos = new THREE.Vector3(...initCam.pos);
    const curLook = new THREE.Vector3(...initCam.look);
    const tgtPos = new THREE.Vector3();
    const tgtLook = new THREE.Vector3();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!reducedMotion) {
        smoothMouseX += (targetMouseX - smoothMouseX) * 0.05;
        smoothMouseY += (targetMouseY - smoothMouseY) * 0.05;
        fanRotors.forEach((f) => {
          f.rotor.rotation.z -= f.speed;
        });
        traceMat.opacity = 0.55 + Math.sin(t * 2.1) * 0.22;
      }

      const p = clamp01(progressRef.current || 0);
      const { interiorOpen, explode } = computeSeparationState(p);

      // 10-Stage Staggered Independent Component Separation (aligned & non-intersecting)
      const s2 = stageProgress(explode, 0.0, 0.22); // Glass & top panel
      const s3 = stageProgress(explode, 0.14, 0.36); // Fans & radiator
      const s4 = stageProgress(explode, 0.26, 0.48); // Liquid tubes
      const s6 = stageProgress(explode, 0.48, 0.72); // Thermal block off processor
      const s7 = stageProgress(explode, 0.6, 0.82); // Horizontal compute card
      const s8 = stageProgress(explode, 0.7, 0.9); // System board backward
      const s9 = stageProgress(explode, 0.78, 0.95); // Power unit & cables
      const s10 = stageProgress(explode, 0.85, 1.0); // Outer frame & brackets

      // Stage 2: Panels separate cleanly along mounting vectors
      sideGlass.position.z = interiorOpen * 1.15 + s2 * 0.85;
      sideGlassMat.opacity = 0.26 * (1 - interiorOpen * 0.72);
      frontGlass.position.x = s2 * 1.15;
      topPanel.position.y = s2 * 1.1;

      // Stage 3: Radiator & cooling units lift/separate cleanly
      radiatorGroup.position.y = s3 * 0.75;
      topFansGroup.position.y = s3 * 0.45;
      frontFansGroup.position.x = s3 * 0.75;
      rearFanGroup.position.x = -s3 * 0.65;

      // Stage 4: Braided tubes separate forward
      liquidTubes.position.z = s4 * 0.65;
      liquidTubes.position.y = s4 * 0.22;

      // Stage 5: Memory modules stagger vertically out of slots
      memorySticks.forEach((m, idx) => {
        const local = stageProgress(explode, 0.36 + idx * 0.04, 0.6 + idx * 0.04);
        m.group.position.y = m.basePos.y + local * 0.55;
        m.group.position.z = m.basePos.z + local * 0.35;
      });

      // Stage 6: Cooling block pulls forward, revealing processor silicon underneath
      thermalBlock.position.z = -0.44 + s6 * 0.88;
      processorChip.position.z = -0.57 + s6 * 0.24;

      // Stage 7: Compute card pulls horizontally outward from PCIe slot
      computeCard.position.z = computeBase.z + s7 * 1.25;
      computeCard.position.x = computeBase.x - s7 * 0.35;

      // Stage 8: System board shifts slightly backward
      systemBoard.position.z = -0.64 - s8 * 0.38;

      // Stage 9: Power unit & cables separate
      powerUnit.position.y = -s9 * 0.58;
      powerUnit.position.z = s9 * 0.35;
      internalCables.position.x = s9 * 0.55;
      internalCables.position.z = s9 * 0.35;

      // Stage 10: Outer chassis & mounting brackets expand outward
      outerFrame.position.z = -s10 * 0.32;
      mountBrackets.position.x = -s10 * 0.85;

      // Camera journey
      const camSample = sampleCamera(p);
      const mobileScale = window.innerWidth < 768 ? 1.32 : 1.0;
      const parallax = reducedMotion ? 0 : 0.16;

      tgtPos.set(
        camSample.pos[0] + smoothMouseX * parallax,
        camSample.pos[1] + smoothMouseY * parallax * 0.6,
        camSample.pos[2] * mobileScale
      );
      tgtLook.set(
        window.innerWidth < 768 ? camSample.look[0] * 0.15 : camSample.look[0],
        camSample.look[1],
        camSample.look[2]
      );

      curPos.lerp(tgtPos, reducedMotion ? 0.3 : 0.085);
      curLook.lerp(tgtLook, reducedMotion ? 0.3 : 0.085);
      camera.position.copy(curPos);
      camera.lookAt(curLook);

      if (Math.abs(camera.fov - camSample.fov) > 0.05) {
        camera.fov += (camSample.fov - camera.fov) * 0.08;
        camera.updateProjectionMatrix();
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      if (container && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [active, progressRef, reducedMotion, onReady, onError]);

  return (
    <div
      ref={mountRef}
      className={`fixed inset-0 z-0 pointer-events-none transition-opacity duration-500 ${
        active ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    />
  );
}
