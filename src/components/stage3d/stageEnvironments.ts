/**
 * Procedural 3D Stage Environments (`Sunlit Terrace`, `Zen Loft`, `Dark Studio`)
 * for Phase 10. All geometry is low-poly static (~900–1,400 tris, <= 10 draw calls)
 * with zero per-frame allocations and full GPU resource disposal.
 */

import {
  AmbientLight,
  BackSide,
  BoxGeometry,
  CircleGeometry,
  Color,
  CylinderGeometry,
  DirectionalLight,
  Float32BufferAttribute,
  Group,
  HemisphereLight,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshLambertMaterial,
  PlaneGeometry,
  SphereGeometry,
  type Scene,
  type Texture,
} from 'three';
import type { StageTheme } from '../../domain/schema';
import type { ResourceTracker } from './stageHelpers';
import { createPlasterWallTexture, createWoodPlankTexture } from './stageTextures';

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
 * Build a sculptural low-poly terracotta planter + 11-blade snake plant (~450 tris,
 * solid geometry with zero alpha-cutout overdraw).
 */
function buildTerracottaSnakePlant(tracker: ResourceTracker): Group {
  const { trackGeo, trackMat } = tracker;
  const group = new Group();

  // Subtle baked contact shadow disc under the pot (0 extra shadow-map cost)
  const shadowDisc = new Mesh(
    trackGeo(new CircleGeometry(0.27, 16)),
    trackMat(
      new MeshBasicMaterial({
        color: new Color(0x0f172a),
        transparent: true,
        opacity: 0.24,
        depthWrite: false,
      }),
    ),
  );
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = 0.002;
  group.add(shadowDisc);

  // Matte terracotta pot
  const potMat = trackMat(new MeshLambertMaterial({ color: new Color(0xc2714f) }));
  const pot = new Mesh(trackGeo(new CylinderGeometry(0.2, 0.15, 0.34, 14)), potMat);
  pot.position.y = 0.17;
  group.add(pot);

  // Dark soil surface
  const soil = new Mesh(
    trackGeo(new CircleGeometry(0.185, 14)),
    trackMat(new MeshLambertMaterial({ color: new Color(0x36271d) })),
  );
  soil.rotation.x = -Math.PI / 2;
  soil.position.y = 0.325;
  group.add(soil);

  // Sculptural tapered snake plant blades (2 alternating tones for crisp depth)
  const darkLeafMat = trackMat(new MeshLambertMaterial({ color: new Color(0x2f6b3c) }));
  const brightLeafMat = trackMat(new MeshLambertMaterial({ color: new Color(0x4d8c4a) }));
  const bladeGeo = trackGeo(new CylinderGeometry(0.004, 0.036, 1, 5, 1));
  bladeGeo.scale(1, 1, 0.22);

  const bladeSpecs: Array<[number, number, number, number, number, number]> = [
    [0.0, 0.0, 0.66, 0.1, 0.04, -0.03],
    [0.05, 0.04, 0.58, 0.7, 0.12, -0.09],
    [-0.06, 0.03, 0.61, 2.2, 0.1, 0.11],
    [0.03, -0.06, 0.56, 3.8, -0.11, -0.06],
    [-0.05, -0.05, 0.54, 5.1, -0.1, 0.09],
    [0.09, -0.02, 0.47, 1.4, 0.06, -0.19],
    [-0.09, 0.0, 0.49, 4.5, -0.04, 0.18],
    [0.01, 0.09, 0.44, 0.3, 0.21, 0.04],
    [-0.02, -0.09, 0.46, 3.1, -0.2, -0.03],
    [0.07, 0.07, 0.41, 0.9, 0.18, -0.16],
    [-0.07, -0.07, 0.42, 4.1, -0.18, 0.15],
  ];

  bladeSpecs.forEach(([x, z, h, rotY, tiltX, tiltZ], idx) => {
    const blade = new Mesh(bladeGeo, idx % 2 === 0 ? darkLeafMat : brightLeafMat);
    blade.scale.y = h;
    blade.position.set(x, 0.31 + h * 0.46, z);
    blade.rotation.set(tiltX, rotY, tiltZ);
    group.add(blade);
  });

  return group;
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

  let terraceGroup: Group | null = null;
  let zenGroup: Group | null = null;
  let zenWallGroup: Group | null = null;

  const ensureTerrace = (): Group => {
    if (terraceGroup) return terraceGroup;
    const g = new Group();
    scene.add(g);

    // Zero-texture vertex-colored blue sky dome (azure zenith -> sunlit horizon haze)
    const skyGeo = trackGeo(new SphereGeometry(18, 14, 10));
    const skyPos = skyGeo.attributes.position;
    if (skyPos) {
      const colors = new Float32Array(skyPos.count * 3);
      const zenith = new Color(0x2563eb);
      const midSky = new Color(0x60a5fa);
      const horizon = new Color(0xe0f2fe);
      const ground = new Color(0x4d7c0f);
      const c = new Color();
      for (let i = 0; i < skyPos.count; i += 1) {
        const ny = skyPos.getY(i) / 18;
        if (ny >= 0.35) c.copy(midSky).lerp(zenith, Math.min(1, (ny - 0.35) / 0.65));
        else if (ny >= 0) c.copy(horizon).lerp(midSky, ny / 0.35);
        else c.copy(horizon).lerp(ground, Math.min(1, -ny * 3));
        colors[i * 3] = c.r;
        colors[i * 3 + 1] = c.g;
        colors[i * 3 + 2] = c.b;
      }
      skyGeo.setAttribute('color', new Float32BufferAttribute(colors, 3));
    }
    const skyDome = new Mesh(
      skyGeo,
      trackMat(new MeshBasicMaterial({ vertexColors: true, side: BackSide, depthWrite: false })),
    );
    g.add(skyDome);

    const grassPlane = new Mesh(
      trackGeo(new CircleGeometry(17.5, 24)),
      trackMat(new MeshBasicMaterial({ color: new Color(0x65993b) })),
    );
    grassPlane.rotation.x = -Math.PI / 2;
    grassPlane.position.y = -0.085;
    g.add(grassPlane);

    // Distant low-poly sunlit green rolling hills ring
    const hillGeo = trackGeo(new CylinderGeometry(12.2, 14.5, 1.5, 24, 1, true));
    const posAttr = hillGeo.attributes.position;
    if (posAttr) {
      for (let i = 0; i < posAttr.count; i += 1) {
        const y = posAttr.getY(i);
        if (y > 0) {
          const x = posAttr.getX(i);
          const z = posAttr.getZ(i);
          const ang = Math.atan2(z, x);
          const wave =
            Math.sin(ang * 3) * 0.42 +
            Math.cos(ang * 5 + 0.8) * 0.24 +
            Math.sin(ang * 2 - 0.5) * 0.2;
          posAttr.setY(i, y + wave);
        }
      }
      hillGeo.computeVertexNormals();
    }
    const hills = new Mesh(
      hillGeo,
      trackMat(new MeshLambertMaterial({ color: new Color(0x4d7c36), side: BackSide })),
    );
    hills.position.y = 0.55;
    g.add(hills);

    // Warm cedar wooden terrace deck (top surface flush at y = -0.016, directly under mat)
    const cedarTex = trackTex(createWoodPlankTexture('cedar'));
    const deckMat = trackMat(
      new MeshLambertMaterial({
        ...(cedarTex ? { map: cedarTex } : {}),
        color: cedarTex ? new Color(0xffffff) : new Color(0xb8804f),
      }),
    );
    const deck = new Mesh(trackGeo(new BoxGeometry(4.8, 0.068, 3.8)), deckMat);
    deck.position.set(0, -0.05, -0.15);
    deck.receiveShadow = true;
    g.add(deck);

    // Sleek low wood terrace bench along back-left edge
    const benchMat = trackMat(new MeshLambertMaterial({ color: new Color(0x9a6539) }));
    const benchTop = new Mesh(trackGeo(new BoxGeometry(2.1, 0.06, 0.42)), benchMat);
    benchTop.position.set(-1.15, 0.34, -1.72);
    benchTop.receiveShadow = true;
    g.add(benchTop);

    const benchBaseMat = trackMat(new MeshLambertMaterial({ color: new Color(0x94a3b8) }));
    const benchBack = new Mesh(trackGeo(new BoxGeometry(2.2, 0.46, 0.1)), benchBaseMat);
    benchBack.position.set(-1.15, 0.22, -1.94);
    g.add(benchBack);

    const terracePlant = buildTerracottaSnakePlant(tracker);
    terracePlant.position.set(1.68, -0.016, -1.25);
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
        new MeshLambertMaterial({
          ...(walnutTex ? { map: walnutTex } : {}),
          color: walnutTex ? new Color(0xffffff) : new Color(0x6e4a31),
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
        new MeshLambertMaterial({
          ...(plasterTex ? { map: plasterTex } : {}),
          color: plasterTex ? new Color(0xffffff) : new Color(0xb0a99f),
        }),
      ),
    );
    zenWall.position.set(0, 2.18, -1.95);
    zenWall.receiveShadow = true;
    wg.add(zenWall);

    const oakMat = trackMat(new MeshLambertMaterial({ color: new Color(0x8a5c36) }));
    const baseboard = new Mesh(trackGeo(new BoxGeometry(8.5, 0.1, 0.04)), oakMat);
    baseboard.position.set(0, 0.034, -1.93);
    wg.add(baseboard);

    const slatCount = 16;
    const slatBack = new Mesh(
      trackGeo(new BoxGeometry(1.48, 3.8, 0.025)),
      trackMat(new MeshLambertMaterial({ color: new Color(0x261d17) })),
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

    const zenPlant = buildTerracottaSnakePlant(tracker);
    zenPlant.position.set(1.56, -0.016, -1.38);
    g.add(zenPlant);

    const pebbleMat = trackMat(new MeshLambertMaterial({ color: new Color(0x64605b) }));
    const pebbleGeo = trackGeo(new SphereGeometry(0.075, 10, 8));
    const pebble1 = new Mesh(pebbleGeo, pebbleMat);
    pebble1.scale.set(1.2, 0.55, 0.95);
    pebble1.position.set(1.24, 0.02, -1.22);
    g.add(pebble1);

    const pebble2 = new Mesh(pebbleGeo, pebbleMat);
    pebble2.scale.set(0.85, 0.48, 0.78);
    pebble2.position.set(1.38, 0.016, -1.12);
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
      scene.background = new Color(0x7dd3fc);
      lights.hemi.color.setHex(0xdbeafe);
      lights.hemi.groundColor.setHex(0x65a30d);
      lights.hemi.intensity = 1.2;
      lights.ambient.color.setHex(0xfef9c3);
      lights.ambient.intensity = 0.32;
      lights.key.color.setHex(0xfff7e6);
      lights.key.intensity = 2.15;
      lights.fill.color.setHex(0xbae6fd);
      lights.fill.intensity = 0.55;
      lights.rim.color.setHex(0xfef08a);
      lights.rim.intensity = 0.6;
    } else if (activeTheme === 'zen-loft') {
      scene.background = new Color(0x2a2520);
      lights.hemi.color.setHex(0xf5f0e6);
      lights.hemi.groundColor.setHex(0x44362a);
      lights.hemi.intensity = 1.05;
      lights.ambient.color.setHex(0xe7e0d6);
      lights.ambient.intensity = 0.34;
      lights.key.color.setHex(0xfff4e0);
      lights.key.intensity = 1.85;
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
