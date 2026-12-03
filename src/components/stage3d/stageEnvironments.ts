/**
 * Procedural 3D Stage Environments (`Sunlit Terrace`, `Zen Loft`, `Dark Studio`)
 * for Phase 10. Rich PBR cedar/walnut wood, sunlit lawn & layered hills, clouded
 * morning sky dome, modern concrete-and-wood terrace bench, and variegated
 * terracotta snake plant — 0 KB extra download, lazy-built per theme, full disposal.
 */

import {
  AmbientLight,
  BackSide,
  BoxGeometry,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  PlaneGeometry,
  SphereGeometry,
  type Scene,
  type Texture,
} from 'three';
import type { StageTheme } from '../../domain/schema';
import type { ResourceTracker } from './stageHelpers';
import {
  createGrassTexture,
  createPlasterWallTexture,
  createSkyDomeTexture,
  createSnakeLeafTexture,
  createWoodPlankTexture,
} from './stageTextures';

export interface StageLights {
  hemi: HemisphereLight;
  ambient: AmbientLight;
  key: DirectionalLight;
  fill: DirectionalLight;
  rim: DirectionalLight;
}

export interface StageEnvironmentsController {
  setTheme: (theme: StageTheme) => void;
  setWallExerciseActive: (active: boolean) => void;
  dispose: () => void;
}

/**
 * Build a sculptural PBR matte terracotta planter + 14 variegated snake-plant blades.
 */
function buildTerracottaSnakePlant(tracker: ResourceTracker, leafTex: Texture | null): Group {
  const { trackGeo, trackMat } = tracker;
  const group = new Group();

  // Soft baked contact shadow under the planter
  const shadowDisc = new Mesh(
    trackGeo(new CircleGeometry(0.28, 20)),
    trackMat(
      new MeshBasicMaterial({
        color: new Color(0x0f172a),
        transparent: true,
        opacity: 0.26,
        depthWrite: false,
      }),
    ),
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.002;
  group.add(shadowDisc);

  // Matte terracotta pot body + subtle rim collar
  const potMat = trackMat(
    new MeshStandardMaterial({ color: new Color(0xc97854), roughness: 0.8, metalness: 0.02 }),
  );
  const pot = new Mesh(trackGeo(new CylinderGeometry(0.21, 0.155, 0.35, 18)), potMat);
  pot.position.y = 0.175;
  group.add(pot);

  const rim = new Mesh(trackGeo(new CylinderGeometry(0.22, 0.21, 0.032, 18)), potMat);
  rim.position.y = 0.345;
  group.add(rim);

  // Dark soil surface
  const soil = new Mesh(
    trackGeo(new CircleGeometry(0.195, 16)),
    trackMat(new MeshStandardMaterial({ color: new Color(0x36271d), roughness: 0.96 })),
  );
  soil.rotation.x = -Math.PI / 2;
  soil.position.y = 0.34;
  group.add(soil);

  // Variegated snake plant blades
  const leafMatA = trackMat(
    new MeshStandardMaterial({
      ...(leafTex ? { map: leafTex } : {}),
      color: leafTex ? new Color(0xffffff) : new Color(0x367342),
      roughness: 0.44,
      metalness: 0.03,
    }),
  );
  const leafMatB = trackMat(
    new MeshStandardMaterial({
      ...(leafTex ? { map: leafTex } : {}),
      color: leafTex ? new Color(0xdff2d8) : new Color(0x528f4e),
      roughness: 0.42,
      metalness: 0.03,
    }),
  );
  const bladeGeo = trackGeo(new CylinderGeometry(0.004, 0.038, 1, 5, 1));
  bladeGeo.scale(1, 1, 0.22);

  const bladeSpecs: Array<[number, number, number, number, number, number]> = [
    [0.0, 0.0, 0.7, 0.1, 0.04, -0.03],
    [0.05, 0.04, 0.62, 0.7, 0.12, -0.09],
    [-0.06, 0.03, 0.65, 2.2, 0.1, 0.11],
    [0.03, -0.06, 0.6, 3.8, -0.11, -0.06],
    [-0.05, -0.05, 0.58, 5.1, -0.1, 0.09],
    [0.09, -0.02, 0.51, 1.4, 0.06, -0.19],
    [-0.09, 0.0, 0.53, 4.5, -0.04, 0.18],
    [0.01, 0.09, 0.48, 0.3, 0.21, 0.04],
    [-0.02, -0.09, 0.5, 3.1, -0.2, -0.03],
    [0.08, 0.08, 0.45, 0.9, 0.18, -0.16],
    [-0.08, -0.08, 0.46, 4.1, -0.18, 0.15],
    [0.07, -0.08, 0.43, 2.6, -0.17, -0.14],
    [-0.07, 0.08, 0.44, 5.5, 0.17, 0.14],
    [0.0, 0.02, 0.56, 1.9, -0.05, 0.06],
  ];

  bladeSpecs.forEach(([x, z, h, rotY, tiltX, tiltZ], idx) => {
    const blade = new Mesh(bladeGeo, idx % 2 === 0 ? leafMatA : leafMatB);
    blade.scale.y = h;
    blade.position.set(x, 0.32 + h * 0.46, z);
    blade.rotation.set(tiltX, rotY, tiltZ);
    group.add(blade);
  });

  return group;
}

function createHillRing(
  tracker: ResourceTracker,
  innerR: number,
  outerR: number,
  height: number,
  colorHex: number,
  phaseOffset: number,
  ampScale: number,
): Mesh {
  const { trackGeo, trackMat } = tracker;
  const hillGeo = trackGeo(new CylinderGeometry(innerR, outerR, height, 36, 1, true));
  const posAttr = hillGeo.attributes.position;
  if (posAttr) {
    for (let i = 0; i < posAttr.count; i += 1) {
      const y = posAttr.getY(i);
      if (y > 0) {
        const x = posAttr.getX(i);
        const z = posAttr.getZ(i);
        const ang = Math.atan2(z, x) + phaseOffset;
        const wave =
          (Math.sin(ang * 3) * 0.45 +
            Math.cos(ang * 5 + 0.8) * 0.28 +
            Math.sin(ang * 2 - 0.4) * 0.22) *
          ampScale;
        posAttr.setY(i, y + wave);
      }
    }
    hillGeo.computeVertexNormals();
  }
  return new Mesh(
    hillGeo,
    trackMat(
      new MeshStandardMaterial({
        color: new Color(colorHex),
        roughness: 0.96,
        metalness: 0.0,
        side: BackSide,
      }),
    ),
  );
}

/**
 * Create the 3 switchable procedural 3D environments and attach them to `scene`.
 */
export function createStageEnvironments(
  scene: Scene,
  tracker: ResourceTracker,
  lights: StageLights,
  darkFloorRing: Mesh,
  initialTheme: StageTheme,
  darkFloorShadow?: Mesh,
): StageEnvironmentsController {
  const { trackGeo, trackMat } = tracker;
  const textures: Texture[] = [];
  const trackTex = <T extends Texture | null>(t: T): T => {
    if (t) textures.push(t);
    return t;
  };

  let sharedLeafTex: Texture | null | undefined;
  const getLeafTex = (): Texture | null => {
    if (sharedLeafTex === undefined) sharedLeafTex = trackTex(createSnakeLeafTexture());
    return sharedLeafTex;
  };

  let terraceGroup: Group | null = null;
  let zenGroup: Group | null = null;
  let zenWallGroup: Group | null = null;

  const ensureTerrace = (): Group => {
    if (terraceGroup) return terraceGroup;
    const g = new Group();
    scene.add(g);

    // Bright morning blue sky dome with soft clouds & warm sun glow
    const skyTex = trackTex(createSkyDomeTexture());
    const skyDome = new Mesh(
      trackGeo(new SphereGeometry(20, 24, 16)),
      trackMat(
        new MeshBasicMaterial({
          ...(skyTex ? { map: skyTex } : {}),
          color: skyTex ? new Color(0xffffff) : new Color(0x7dd3fc),
          side: BackSide,
          depthWrite: false,
        }),
      ),
    );
    g.add(skyDome);

    // Rich sunlit textured grass lawn surrounding the wooden terrace
    const grassTex = trackTex(createGrassTexture());
    const grassPlane = new Mesh(
      trackGeo(new CircleGeometry(19, 36)),
      trackMat(
        new MeshStandardMaterial({
          ...(grassTex ? { map: grassTex } : {}),
          color: grassTex ? new Color(0xffffff) : new Color(0x65993b),
          roughness: 0.94,
          metalness: 0.0,
        }),
      ),
    );
    grassPlane.rotation.x = -Math.PI / 2;
    grassPlane.position.y = -0.09;
    g.add(grassPlane);

    // Two layered distant rolling hill ridges (near emerald + far hazy blue-green)
    const nearHills = createHillRing(tracker, 12.2, 14.2, 1.35, 0x55843b, 0.2, 0.9);
    nearHills.position.y = 0.45;
    g.add(nearHills);

    const farHills = createHillRing(tracker, 15.8, 18.2, 2.35, 0x6b9468, 1.4, 1.35);
    farHills.position.y = 0.95;
    g.add(farHills);

    // Warm PBR cedar wooden terrace deck (top surface flush at y = -0.016, directly under mat)
    const cedarTex = trackTex(createWoodPlankTexture('cedar'));
    const deckMat = trackMat(
      new MeshStandardMaterial({
        ...(cedarTex ? { map: cedarTex } : {}),
        color: cedarTex ? new Color(0xffffff) : new Color(0xc48a54),
        roughness: 0.64,
        metalness: 0.04,
      }),
    );
    const deck = new Mesh(trackGeo(new BoxGeometry(5.0, 0.072, 3.9)), deckMat);
    deck.position.set(0, -0.052, -0.15);
    deck.receiveShadow = true;
    g.add(deck);

    // Clean recessed dark deck fascia trim around perimeter
    const fasciaMat = trackMat(
      new MeshStandardMaterial({ color: new Color(0x4a311e), roughness: 0.86, metalness: 0.04 }),
    );
    const fascia = new Mesh(trackGeo(new BoxGeometry(5.04, 0.035, 3.94)), fasciaMat);
    fascia.position.set(0, -0.075, -0.15);
    g.add(fascia);

    // Sleek modern cedar-and-concrete terrace bench along back-left edge
    const benchWoodMat = trackMat(
      new MeshStandardMaterial({
        ...(cedarTex ? { map: cedarTex } : {}),
        color: cedarTex ? new Color(0xf5e2cf) : new Color(0xa87040),
        roughness: 0.62,
        metalness: 0.04,
      }),
    );
    const benchTop = new Mesh(trackGeo(new BoxGeometry(2.25, 0.065, 0.44)), benchWoodMat);
    benchTop.position.set(-1.18, 0.36, -1.72);
    benchTop.receiveShadow = true;
    g.add(benchTop);

    const benchLegL = new Mesh(trackGeo(new BoxGeometry(0.14, 0.36, 0.4)), benchWoodMat);
    benchLegL.position.set(-2.18, 0.17, -1.72);
    g.add(benchLegL);

    const benchLegR = new Mesh(trackGeo(new BoxGeometry(0.14, 0.36, 0.4)), benchWoodMat);
    benchLegR.position.set(-0.18, 0.17, -1.72);
    g.add(benchLegR);

    const concreteMat = trackMat(
      new MeshStandardMaterial({ color: new Color(0xa3a8ae), roughness: 0.88, metalness: 0.03 }),
    );
    const benchBack = new Mesh(trackGeo(new BoxGeometry(2.38, 0.5, 0.11)), concreteMat);
    benchBack.position.set(-1.18, 0.23, -1.96);
    benchBack.receiveShadow = true;
    g.add(benchBack);

    const terracePlant = buildTerracottaSnakePlant(tracker, getLeafTex());
    terracePlant.position.set(1.72, -0.016, -1.25);
    g.add(terracePlant);

    terraceGroup = g;
    return g;
  };

  const ensureZenLoft = (): Group => {
    if (zenGroup) return zenGroup;
    const g = new Group();
    scene.add(g);

    const walnutTex = trackTex(createWoodPlankTexture('walnut'));
    const zenFloor = new Mesh(
      trackGeo(new PlaneGeometry(8.5, 7.5)),
      trackMat(
        new MeshStandardMaterial({
          ...(walnutTex ? { map: walnutTex } : {}),
          color: walnutTex ? new Color(0xffffff) : new Color(0x6e4a31),
          roughness: 0.58,
          metalness: 0.06,
        }),
      ),
    );
    zenFloor.rotation.x = -Math.PI / 2;
    zenFloor.position.y = -0.016;
    zenFloor.receiveShadow = true;
    g.add(zenFloor);

    const plasterTex = trackTex(createPlasterWallTexture());
    const wg = new Group();
    g.add(wg);

    const zenWall = new Mesh(
      trackGeo(new PlaneGeometry(8.5, 4.4)),
      trackMat(
        new MeshStandardMaterial({
          ...(plasterTex ? { map: plasterTex } : {}),
          color: plasterTex ? new Color(0xffffff) : new Color(0xb0a99f),
          roughness: 0.9,
          metalness: 0.02,
        }),
      ),
    );
    zenWall.position.set(0, 2.18, -1.95);
    zenWall.receiveShadow = true;
    wg.add(zenWall);

    const oakMat = trackMat(
      new MeshStandardMaterial({ color: new Color(0x8a5c36), roughness: 0.66, metalness: 0.05 }),
    );
    const baseboard = new Mesh(trackGeo(new BoxGeometry(8.5, 0.1, 0.04)), oakMat);
    baseboard.position.set(0, 0.034, -1.93);
    wg.add(baseboard);

    const slatCount = 16;
    const slatBack = new Mesh(
      trackGeo(new BoxGeometry(1.48, 3.8, 0.025)),
      trackMat(new MeshStandardMaterial({ color: new Color(0x261d17), roughness: 0.95 })),
    );
    slatBack.position.set(-1.82, 1.88, -1.935);
    wg.add(slatBack);

    const slatGeo = trackGeo(new BoxGeometry(0.045, 3.8, 0.038));
    const slats = new InstancedMesh(slatGeo, oakMat, slatCount);
    const m = new Matrix4();
    for (let i = 0; i < slatCount; i += 1) {
      m.makeTranslation(-2.5 + i * 0.09, 1.88, -1.915);
      slats.setMatrixAt(i, m);
    }
    slats.instanceMatrix.needsUpdate = true;
    wg.add(slats);

    const zenPlant = buildTerracottaSnakePlant(tracker, getLeafTex());
    zenPlant.position.set(1.56, -0.016, -1.38);
    g.add(zenPlant);

    const pebbleMat = trackMat(
      new MeshStandardMaterial({ color: new Color(0x64605b), roughness: 0.82, metalness: 0.04 }),
    );
    const pebbleGeo = trackGeo(new SphereGeometry(0.075, 14, 10));
    const pebble1 = new Mesh(pebbleGeo, pebbleMat);
    pebble1.scale.set(1.25, 0.55, 0.95);
    pebble1.position.set(1.22, 0.02, -1.22);
    g.add(pebble1);

    const pebble2 = new Mesh(pebbleGeo, pebbleMat);
    pebble2.scale.set(0.85, 0.48, 0.78);
    pebble2.position.set(1.37, 0.016, -1.11);
    g.add(pebble2);

    zenWallGroup = wg;
    zenGroup = g;
    return g;
  };

  // ── 3. Theme Switching & Lighting Presets ──────────────────────────────────
  let activeTheme: StageTheme = initialTheme;
  let wallExerciseActive = false;

  const applyTheme = (): void => {
    if (activeTheme === 'terrace') ensureTerrace();
    if (activeTheme === 'zen-loft') ensureZenLoft();

    if (terraceGroup) terraceGroup.visible = activeTheme === 'terrace';
    if (zenGroup) zenGroup.visible = activeTheme === 'zen-loft';
    if (zenWallGroup) zenWallGroup.visible = activeTheme === 'zen-loft' && !wallExerciseActive;
    darkFloorRing.visible = activeTheme === 'dark';
    if (darkFloorShadow) darkFloorShadow.visible = activeTheme === 'dark';

    if (activeTheme === 'terrace') {
      scene.background = new Color(0x87cefa);
      lights.hemi.color.setHex(0xe0f2fe);
      lights.hemi.groundColor.setHex(0x6da137);
      lights.hemi.intensity = 1.25;
      lights.ambient.color.setHex(0xfffbeb);
      lights.ambient.intensity = 0.34;
      lights.key.color.setHex(0xfff7e2);
      lights.key.intensity = 2.25;
      lights.fill.color.setHex(0xbae6fd);
      lights.fill.intensity = 0.6;
      lights.rim.color.setHex(0xfef08a);
      lights.rim.intensity = 0.65;
    } else if (activeTheme === 'zen-loft') {
      scene.background = new Color(0x2a2520);
      lights.hemi.color.setHex(0xf5f0e6);
      lights.hemi.groundColor.setHex(0x44362a);
      lights.hemi.intensity = 1.05;
      lights.ambient.color.setHex(0xe7e0d6);
      lights.ambient.intensity = 0.34;
      lights.key.color.setHex(0xfff4e0);
      lights.key.intensity = 1.9;
      lights.fill.color.setHex(0xe2e8f0);
      lights.fill.intensity = 0.5;
      lights.rim.color.setHex(0xfde68a);
      lights.rim.intensity = 0.55;
    } else {
      scene.background = null;
      lights.hemi.color.setHex(0xe2e8f0);
      lights.hemi.groundColor.setHex(0x0f172a);
      lights.hemi.intensity = 1.05;
      lights.ambient.color.setHex(0x94a3b8);
      lights.ambient.intensity = 0.35;
      lights.key.color.setHex(0xfffaf2);
      lights.key.intensity = 1.9;
      lights.fill.color.setHex(0xdbeafe);
      lights.fill.intensity = 0.55;
      lights.rim.color.setHex(0x34d399);
      lights.rim.intensity = 0.95;
    }
  };

  applyTheme();

  return {
    setTheme(theme: StageTheme) {
      if (theme === activeTheme) return;
      activeTheme = theme;
      applyTheme();
    },
    setWallExerciseActive(active: boolean) {
      if (active === wallExerciseActive) return;
      wallExerciseActive = active;
      if (zenWallGroup) zenWallGroup.visible = activeTheme === 'zen-loft' && !wallExerciseActive;
    },
    dispose() {
      for (const tex of textures) {
        tex.dispose();
      }
      textures.length = 0;
    },
  };
}
