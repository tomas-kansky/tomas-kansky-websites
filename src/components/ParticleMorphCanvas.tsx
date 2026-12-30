import { useEffect, useRef } from 'react';

interface ParticleMorphCanvasProps {
  stageProgress: number;
}

type Vec3 = [number, number, number];

const STAGE_COUNT = 7;
const STAR_COUNT = 550;

const PALETTE = {
  cobalt: [0.231, 0.51, 0.965] as Vec3, // #3B82F6
  sky: [0.376, 0.647, 0.98] as Vec3, // #60A5FA
  gold: [0.961, 0.62, 0.043] as Vec3, // #F59E0B
  amber: [0.992, 0.878, 0.278] as Vec3, // #FDE047
  white: [0.973, 0.98, 0.988] as Vec3, // #F8FAFC
};

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function rotateX(v: Vec3, angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [v[0], v[1] * c - v[2] * s, v[1] * s + v[2] * c];
}

function rotateY(v: Vec3, angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [v[0] * c + v[2] * s, v[1], -v[0] * s + v[2] * c];
}

function rotateZ(v: Vec3, angle: number): Vec3 {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]];
}

function writeParticle(
  pos: Float32Array,
  col: Float32Array,
  idx: number,
  p: Vec3,
  c: Vec3
) {
  const o = idx * 3;
  pos[o] = p[0];
  pos[o + 1] = p[1];
  pos[o + 2] = p[2];
  col[o] = c[0];
  col[o + 1] = c[1];
  col[o + 2] = c[2];
}

function mixColor(a: Vec3, b: Vec3, t: number): Vec3 {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}

function getStageCenters(isDesktop: boolean): Vec3[] {
  if (!isDesktop) {
    return [
      [0.0, -0.18, -0.45],
      [0.0, 0.0, 0.0],
      [0.0, 0.05, -0.4],
      [0.0, 0.0, -0.35],
      [0.0, 0.1, -0.55],
      [0.0, -0.02, -0.45],
      [0.0, 0.04, -0.5],
    ];
  }
  return [
    [1.18, -0.05, 0.0], // 0: Rocket right
    [0.0, 0.0, 0.0], // 1: Manifesto starburst
    [-1.18, 0.02, 0.0], // 2: Satellite left
    [0.95, 0.0, 0.0], // 3: Solutions nebula right
    [0.9, 0.0, 0.0], // 4: Expertise globe right
    [-1.12, -0.04, 0.0], // 5: Astronaut left
    [0.0, 0.04, -0.15], // 6: Astronaut centered behind email
  ];
}

interface StageData {
  positions: Float32Array[];
  colors: Float32Array[];
  seeds: Float32Array;
  dirs: Float32Array;
  centers: Vec3[];
  totalCount: number;
}

function sampleEllipsoid(
  rng: () => number,
  cx: number,
  cy: number,
  cz: number,
  rx: number,
  ry: number,
  rz: number
): Vec3 {
  const u = rng();
  const v = rng();
  const theta = 2 * Math.PI * u;
  const phi = Math.acos(2 * v - 1);
  const r = 0.88 + rng() * 0.16;
  return [
    cx + rx * r * Math.sin(phi) * Math.cos(theta),
    cy + ry * r * Math.cos(phi),
    cz + rz * r * Math.sin(phi) * Math.sin(theta),
  ];
}

function sampleCapsule(
  rng: () => number,
  a: Vec3,
  b: Vec3,
  radius: number
): Vec3 {
  const t = rng();
  const theta = rng() * Math.PI * 2;
  const r = radius * (0.78 + rng() * 0.25);
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const dz = b[2] - a[2];
  const len = Math.hypot(dx, dy, dz) || 1;
  const ux = dx / len;
  const uy = dy / len;
  const uz = dz / len;
  // Orthogonal basis
  const refX = Math.abs(ux) < 0.8 ? 1 : 0;
  const refY = Math.abs(ux) < 0.8 ? 0 : 1;
  let px = uy * 0 - uz * refY;
  let py = uz * refX - ux * 0;
  let pz = ux * refY - uy * refX;
  const plen = Math.hypot(px, py, pz) || 1;
  px /= plen;
  py /= plen;
  pz /= plen;
  const qx = uy * pz - uz * py;
  const qy = uz * px - ux * pz;
  const qz = ux * py - uy * px;
  const cosT = Math.cos(theta) * r;
  const sinT = Math.sin(theta) * r;
  return [
    a[0] + dx * t + px * cosT + qx * sinT,
    a[1] + dy * t + py * cosT + qy * sinT,
    a[2] + dz * t + pz * cosT + qz * sinT,
  ];
}

function buildStageData(shapeCount: number, isDesktop: boolean): StageData {
  const rng = mulberry32(42);
  const totalCount = shapeCount + STAR_COUNT;
  const centers = getStageCenters(isDesktop);
  const positions = Array.from({ length: STAGE_COUNT }, () => new Float32Array(totalCount * 3));
  const colors = Array.from({ length: STAGE_COUNT }, () => new Float32Array(totalCount * 3));
  const seeds = new Float32Array(totalCount * 3); // [morphDelay, isStar, sizeBias]
  const dirs = new Float32Array(totalCount * 3); // burst direction

  for (let i = 0; i < shapeCount; i++) {
    seeds[i * 3] = rng();
    seeds[i * 3 + 1] = 0.0;
    seeds[i * 3 + 2] = 0.65 + rng() * 0.9;

    const u = rng();
    const v = rng();
    const theta = 2 * Math.PI * u;
    const phi = Math.acos(2 * v - 1);
    const mag = 0.65 + rng() * 1.15;
    dirs[i * 3] = Math.sin(phi) * Math.cos(theta) * mag;
    dirs[i * 3 + 1] = Math.cos(phi) * mag;
    dirs[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * mag * 0.7;
  }

  // Stage 0: Rocket (centered locally at origin, offset by centers[0])
  const c0 = centers[0];
  for (let i = 0; i < shapeCount; i++) {
    const pick = rng();
    let local: Vec3;
    let color: Vec3;

    if (pick < 0.24) {
      // Ogive nose cone
      const t = rng();
      const y = 0.42 + t * 0.88;
      const r = 0.34 * Math.pow(1 - t, 0.72) * (0.94 + rng() * 0.09);
      const a = rng() * Math.PI * 2;
      local = [Math.cos(a) * r, y, Math.sin(a) * r];
      color = t > 0.65 ? PALETTE.amber : mixColor(PALETTE.white, PALETTE.gold, t * 0.45);
    } else if (pick < 0.56) {
      // Cylindrical hull
      const t = rng();
      const y = -0.68 + t * 1.1;
      const swell = Math.sin(t * Math.PI) * 0.04;
      const r = (0.34 + swell) * (0.93 + rng() * 0.1);
      const a = rng() * Math.PI * 2;
      local = [Math.cos(a) * r, y, Math.sin(a) * r];
      if (Math.abs(y - 0.12) < 0.13 && Math.sin(a) > 0.72) {
        // Cobalt porthole highlight
        color = PALETTE.sky;
      } else {
        color = rng() > 0.28 ? PALETTE.white : mixColor(PALETTE.sky, PALETTE.white, 0.4);
      }
    } else if (pick < 0.74) {
      // 3 swept delta fins at 120°
      const finIdx = Math.floor(rng() * 3);
      const finAngle = (finIdx * Math.PI * 2) / 3 + 0.3;
      const u = rng();
      const v = rng();
      const span = 0.33 + u * 0.42;
      const yBottom = -0.78 - u * 0.16;
      const yTop = -0.22 - u * 0.56;
      const y = yBottom + v * (yTop - yBottom);
      const thick = (rng() - 0.5) * 0.04;
      local = [
        Math.cos(finAngle) * span - Math.sin(finAngle) * thick,
        y,
        Math.sin(finAngle) * span + Math.cos(finAngle) * thick,
      ];
      color = u > 0.45 ? PALETTE.cobalt : mixColor(PALETTE.white, PALETTE.cobalt, 0.65);
    } else if (pick < 0.79) {
      // Porthole rim ring
      const a = rng() * Math.PI * 2;
      const rad = 0.12 + rng() * 0.03;
      local = [Math.cos(a) * rad, 0.16 + Math.sin(a) * rad, 0.33];
      color = rng() > 0.4 ? PALETTE.cobalt : PALETTE.sky;
    } else {
      // Conical exhaust plume (bright gold/amber)
      const t = rng();
      const y = -0.72 - t * 0.85;
      const r = (0.14 + t * 0.26) * Math.sqrt(rng());
      const a = rng() * Math.PI * 2;
      local = [Math.cos(a) * r, y, Math.sin(a) * r];
      color =
        t < 0.3
          ? mixColor(PALETTE.white, PALETTE.amber, t / 0.3)
          : mixColor(PALETTE.amber, PALETTE.gold, (t - 0.3) / 0.7);
    }

    local = rotateX(rotateZ(local, -0.52), 0.22);
    writeParticle(
      positions[0],
      colors[0],
      i,
      [local[0] + c0[0], local[1] + c0[1], local[2] + c0[2]],
      color
    );
  }

  // Stage 1: Manifesto Starburst (full viewport)
  for (let i = 0; i < shapeCount; i++) {
    const x = (rng() * 2 - 1) * 3.85;
    const y = (rng() * 2 - 1) * 2.45;
    const z = -2.45 + rng() * 3.85;
    const band = rng();
    const color =
      band < 0.56
        ? mixColor(PALETTE.white, PALETTE.sky, rng() * 0.3)
        : band < 0.8
          ? PALETTE.cobalt
          : mixColor(PALETTE.gold, PALETTE.amber, rng());
    writeParticle(positions[1], colors[1], i, [x, y, z], color);
  }

  // Stage 2: Orbital Satellite (left side on desktop)
  const c2 = centers[2];
  for (let i = 0; i < shapeCount; i++) {
    const pick = rng();
    let local: Vec3;
    let color: Vec3;

    if (pick < 0.28) {
      // Central octagonal gold/white bus
      const face = Math.floor(rng() * 8);
      const a0 = (face * Math.PI) / 4;
      const a1 = ((face + 1) * Math.PI) / 4;
      const edgeT = rng();
      const y = (rng() * 2 - 1) * 0.42;
      const r = 0.29;
      if (rng() < 0.22) {
        // Caps
        const rad = r * Math.sqrt(rng());
        const ang = rng() * Math.PI * 2;
        local = [Math.cos(ang) * rad, rng() < 0.5 ? 0.42 : -0.42, Math.sin(ang) * rad];
      } else {
        const x = Math.cos(a0) * r * (1 - edgeT) + Math.cos(a1) * r * edgeT;
        const z = Math.sin(a0) * r * (1 - edgeT) + Math.sin(a1) * r * edgeT;
        local = [x, y, z];
      }
      color = rng() < 0.62 ? mixColor(PALETTE.gold, PALETTE.amber, rng() * 0.6) : PALETTE.white;
    } else if (pick < 0.42) {
      // Parabolic dish & feed horn
      if (rng() < 0.84) {
        const rad = 0.04 + 0.36 * Math.sqrt(rng());
        const ang = rng() * Math.PI * 2;
        const depth = rad * rad * 1.15;
        local = [Math.cos(ang) * rad, 0.52 + depth * 0.9, Math.sin(ang) * rad];
        color = rad > 0.31 ? PALETTE.gold : PALETTE.white;
      } else {
        // Feed horn
        const h = rng() * 0.3;
        local = [(rng() - 0.5) * 0.025, 0.58 + h, (rng() - 0.5) * 0.025];
        color = PALETTE.amber;
      }
    } else {
      // Two symmetric rectangular solar wings (4 panels each with gaps)
      const side = rng() < 0.5 ? -1 : 1;
      const panel = Math.floor(rng() * 4);
      const u = rng();
      const v = rng();
      const wingX = side * (0.42 + panel * 0.32 + u * 0.27);
      const wingY = (v * 2 - 1) * 0.34;
      const wingZ = (rng() - 0.5) * 0.025;
      local = [wingX, wingY, wingZ];
      const onBorder = u < 0.08 || u > 0.92 || v < 0.09 || v > 0.91;
      color = onBorder
        ? PALETTE.white
        : rng() < 0.65
          ? PALETTE.cobalt
          : mixColor(PALETTE.sky, PALETTE.white, 0.25);
    }

    local = rotateY(rotateZ(local, 0.45), -0.25);
    writeParticle(
      positions[2],
      colors[2],
      i,
      [local[0] + c2[0], local[1] + c2[1], local[2] + c2[2]],
      color
    );
  }

  // Stage 3: Solutions Bifurcating Data Nebula (right side on desktop)
  const c3 = centers[3];
  for (let i = 0; i < shapeCount; i++) {
    const stream = rng() < 0.48 ? -1 : 1;
    const t = rng();
    const s = t * 2 - 1;
    const baseAngle = t * Math.PI * 3.1 + (stream < 0 ? Math.PI : 0);
    const spread = 0.28 + Math.sin(t * Math.PI) * 0.52;
    const radial = spread * Math.pow(rng(), 0.55);
    const jitterA = rng() * Math.PI * 2;
    const x = s * 1.45 + Math.cos(baseAngle) * 0.28 + Math.cos(jitterA) * radial * 0.55;
    const y = stream * (0.28 + Math.abs(s) * 0.38) + Math.sin(baseAngle) * 0.34 + Math.sin(jitterA) * radial * 0.5;
    const z = Math.sin(baseAngle * 0.7) * 0.55 + (rng() - 0.5) * 0.65;
    const color =
      stream < 0
        ? mixColor(PALETTE.gold, PALETTE.amber, rng())
        : rng() < 0.65
          ? mixColor(PALETTE.cobalt, PALETTE.sky, rng())
          : PALETTE.white;
    writeParticle(
      positions[3],
      colors[3],
      i,
      [x + c3[0], y + c3[1], z + c3[2]],
      color
    );
  }

  // Stage 4: Expertise Network Globe (right side, tilted 23.5°)
  const c4 = centers[4];
  const goldenRatio = (1 + Math.sqrt(5)) / 2;
  const globeTilt = (23.5 * Math.PI) / 180;
  for (let i = 0; i < shapeCount; i++) {
    const pick = rng();
    let local: Vec3;
    let color: Vec3;
    const R = 1.38;

    if (pick < 0.55) {
      // Fibonacci sphere lattice
      const k = i % Math.floor(shapeCount * 0.6);
      const total = shapeCount * 0.6;
      const theta = (2 * Math.PI * k) / goldenRatio;
      const phi = Math.acos(1 - (2 * (k + 0.5)) / total);
      const jitter = 0.985 + rng() * 0.03;
      local = [
        R * jitter * Math.sin(phi) * Math.cos(theta),
        R * jitter * Math.cos(phi),
        R * jitter * Math.sin(phi) * Math.sin(theta),
      ];
      const latBand = Math.abs(local[1]) / R;
      color =
        latBand < 0.25 && rng() < 0.45
          ? PALETTE.gold
          : rng() < 0.7
            ? mixColor(PALETTE.cobalt, PALETTE.sky, rng())
            : PALETTE.white;
    } else if (pick < 0.88) {
      // Crisp latitude and meridian bands
      if (rng() < 0.5) {
        const latIdx = Math.floor(rng() * 7) - 3;
        const lat = (latIdx * Math.PI) / 9;
        const lon = rng() * Math.PI * 2;
        local = [
          R * Math.cos(lat) * Math.cos(lon),
          R * Math.sin(lat),
          R * Math.cos(lat) * Math.sin(lon),
        ];
        color = latIdx === 0 ? PALETTE.amber : mixColor(PALETTE.gold, PALETTE.white, 0.35);
      } else {
        const merIdx = Math.floor(rng() * 10);
        const lon = (merIdx * Math.PI) / 5;
        const lat = (rng() - 0.5) * Math.PI;
        local = [
          R * Math.cos(lat) * Math.cos(lon),
          R * Math.sin(lat),
          R * Math.cos(lat) * Math.sin(lon),
        ];
        color = rng() < 0.6 ? PALETTE.sky : PALETTE.white;
      }
    } else {
      // Inner subtle core nodes
      const rad = R * (0.28 + rng() * 0.45);
      const u = rng();
      const v = rng();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      local = [
        rad * Math.sin(phi) * Math.cos(theta),
        rad * Math.cos(phi),
        rad * Math.sin(phi) * Math.sin(theta),
      ];
      color = rng() < 0.5 ? PALETTE.gold : PALETTE.cobalt;
    }

    local = rotateZ(local, globeTilt);
    writeParticle(
      positions[4],
      colors[4],
      i,
      [local[0] + c4[0], local[1] + c4[1], local[2] + c4[2]],
      color
    );
  }

  // Stage 5 & 6: Articulated 3D Astronaut (Stage 5 left, Stage 6 centered behind email)
  const c5 = centers[5];
  const c6 = centers[6];
  for (let i = 0; i < shapeCount; i++) {
    const pick = rng();
    let p: Vec3;
    let isVisor = false;

    if (pick < 0.22) {
      // Spherical helmet
      p = sampleEllipsoid(rng, 0.0, 0.72, 0.05, 0.34, 0.35, 0.34);
      if (p[2] > 0.24 && p[1] > 0.54 && p[1] < 0.88 && Math.abs(p[0]) < 0.26) {
        isVisor = true;
      }
    } else if (pick < 0.34) {
      // PLSS backpack
      p = [
        (rng() * 2 - 1) * 0.28,
        -0.02 + rng() * 0.62,
        -0.25 - rng() * 0.22,
      ];
    } else if (pick < 0.55) {
      // Torso
      p = sampleEllipsoid(rng, 0.0, 0.14, 0.0, 0.33, 0.42, 0.24);
    } else if (pick < 0.72) {
      // Arms (slightly raised zero-G pose)
      const side = rng() < 0.5 ? -1 : 1;
      if (rng() < 0.52) {
        p = sampleCapsule(
          rng,
          [side * 0.29, 0.34, 0.02],
          [side * 0.58, 0.48 + (side > 0 ? 0.08 : -0.05), 0.18],
          0.115
        );
      } else {
        p = sampleCapsule(
          rng,
          [side * 0.58, 0.48 + (side > 0 ? 0.08 : -0.05), 0.18],
          [side * 0.66, 0.72 + (side > 0 ? 0.1 : -0.14), 0.36],
          0.095
        );
      }
    } else {
      // Bent floating legs + boots
      const side = rng() < 0.5 ? -1 : 1;
      if (rng() < 0.52) {
        p = sampleCapsule(
          rng,
          [side * 0.16, -0.22, 0.02],
          [side * 0.24 + (side < 0 ? -0.08 : 0.04), -0.62, 0.2],
          0.135
        );
      } else {
        p = sampleCapsule(
          rng,
          [side * 0.24 + (side < 0 ? -0.08 : 0.04), -0.62, 0.2],
          [side * 0.3, -1.04 + (side < 0 ? 0.1 : 0.0), 0.02],
          0.115
        );
      }
    }

    // Dual-tone rim shading (gold right rim, cobalt left shadow, crisp white highlights)
    let color: Vec3;
    if (isVisor) {
      color = mixColor(PALETTE.gold, PALETTE.amber, rng() * 0.75);
    } else if (p[0] > 0.14) {
      color = mixColor(PALETTE.white, PALETTE.gold, Math.min(1, (p[0] - 0.14) * 2.2));
    } else if (p[0] < -0.12) {
      color = mixColor(PALETTE.white, PALETTE.cobalt, Math.min(1, (-p[0] - 0.12) * 2.3));
    } else {
      color = rng() < 0.7 ? PALETTE.white : PALETTE.sky;
    }

    const pose5 = rotateZ(rotateY(p, 0.32), -0.16);
    writeParticle(
      positions[5],
      colors[5],
      i,
      [pose5[0] + c5[0], pose5[1] + c5[1], pose5[2] + c5[2]],
      color
    );

    const pose6 = rotateZ(rotateY(p, -0.22), 0.1);
    writeParticle(
      positions[6],
      colors[6],
      i,
      [pose6[0] * 1.06 + c6[0], pose6[1] * 1.06 + c6[1], pose6[2] * 1.06 + c6[2]],
      color
    );
  }

  // Persistent ambient deep-space stars across all stages
  for (let s = 0; s < STAR_COUNT; s++) {
    const idx = shapeCount + s;
    const x = (rng() * 2 - 1) * 5.2;
    const y = (rng() * 2 - 1) * 3.2;
    const z = -4.2 + rng() * 3.0;
    const tint = rng();
    const color =
      tint < 0.72
        ? PALETTE.white
        : tint < 0.88
          ? PALETTE.sky
          : PALETTE.amber;
    seeds[idx * 3] = rng();
    seeds[idx * 3 + 1] = 1.0; // isStar flag
    seeds[idx * 3 + 2] = 0.45 + rng() * 0.65;
    for (let stage = 0; stage < STAGE_COUNT; stage++) {
      writeParticle(positions[stage], colors[stage], idx, [x, y, z], color);
    }
  }

  return { positions, colors, seeds, dirs, centers, totalCount };
}

const VERT_SRC = `
  attribute vec3 aPosA;
  attribute vec3 aColA;
  attribute vec3 aPosB;
  attribute vec3 aColB;
  attribute vec3 aSeed;
  attribute vec3 aDir;

  uniform float uMorph;
  uniform float uTime;
  uniform float uBurstAmp;
  uniform float uAspect;
  uniform float uDpr;
  uniform float uReduced;
  uniform vec2 uMouse;
  uniform vec3 uCenterA;
  uniform vec3 uCenterB;
  uniform float uRotRateA;
  uniform float uRotRateB;

  varying vec3 vColor;
  varying float vAlpha;

  vec3 rotY(vec3 v, float a) {
    float c = cos(a);
    float s = sin(a);
    return vec3(v.x * c + v.z * s, v.y, -v.x * s + v.z * c);
  }

  void main() {
    float isStar = aSeed.y;
    if (isStar > 0.5) {
      vec3 sp = aPosA;
      sp.x -= uMouse.x * 0.08 * (1.0 - uReduced);
      sp.y -= uMouse.y * 0.06 * (1.0 - uReduced);
      float zCam = 4.3 - sp.z;
      float scale = 1.0 / max(0.8, zCam * 0.46);
      gl_Position = vec4(sp.x * scale / uAspect, sp.y * scale, 0.0, 1.0);
      float twinkle = 0.45 + 0.55 * sin(uTime * 1.4 + aSeed.x * 40.0);
      gl_PointSize = clamp(aSeed.z * 2.2 * uDpr, 1.0, 3.6 * uDpr);
      vColor = aColA;
      vAlpha = (0.28 + twinkle * 0.42) * (1.0 - smoothstep(0.0, 4.2, -sp.z) * 0.35);
      return;
    }

    float stagger = aSeed.x * 0.18;
    float localT = smoothstep(0.0, 1.0, clamp((uMorph - stagger) / 0.82, 0.0, 1.0));

    float spin = uTime * (1.0 - uReduced);
    float mouseYaw = uMouse.x * 0.18 * (1.0 - uReduced);

    vec3 localA = rotY(aPosA - uCenterA, spin * uRotRateA + mouseYaw) + uCenterA;
    vec3 localB = rotY(aPosB - uCenterB, spin * uRotRateB + mouseYaw) + uCenterB;

    vec3 p = mix(localA, localB, localT);

    float burst = sin(localT * 3.14159265) * uBurstAmp * (1.0 - uReduced);
    p += aDir * burst;

    // Gentle zero-G float
    p.y += sin(uTime * 0.75 + aSeed.x * 12.0) * 0.025 * (1.0 - uReduced);
    p.x += uMouse.x * 0.12 * (1.0 - uReduced);
    p.y += uMouse.y * 0.08 * (1.0 - uReduced);

    float camDist = 4.3;
    float denom = max(1.1, camDist - p.z);
    float persp = 2.414 / denom;
    vec2 ndc = vec2((p.x * persp) / uAspect, p.y * persp);

    // Interactive cursor repulsion in screen space
    if (uReduced < 0.5) {
      vec2 diff = ndc - uMouse;
      float d = length(diff);
      float repel = smoothstep(0.32, 0.0, d);
      if (d > 0.001) {
        ndc += normalize(diff) * repel * 0.09;
      }
    }

    gl_Position = vec4(ndc, clamp(-p.z * 0.1, -1.0, 1.0), 1.0);
    float baseSize = mix(2.0, 3.8, aSeed.z) * persp * uDpr * 0.92;
    gl_PointSize = clamp(baseSize, 1.4 * uDpr, 7.2 * uDpr);

    vColor = mix(aColA, aColB, localT);
    vAlpha = clamp(0.45 + persp * 0.35, 0.25, 0.92);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;
    float glow = smoothstep(0.5, 0.05, dist);
    gl_FragColor = vec4(vColor, vAlpha * glow);
  }
`;

const STAGE_ROT_RATES = [0.22, 0.02, 0.16, 0.18, 0.2, 0.11, 0.08];

function compileShader(gl: WebGLRenderingContext, type: number, src: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, src);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function ParticleMorphCanvas({ stageProgress }: ParticleMorphCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetStageRef = useRef(stageProgress);

  useEffect(() => {
    targetStageRef.current = stageProgress;
  }, [stageProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.innerWidth >= 768;
    const shapeCount = isDesktop ? 8500 : 4200;
    const data = buildStageData(shapeCount, isDesktop);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onPointerLeave = () => {
      mouse.tx = 0;
      mouse.ty = 0;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', onPointerLeave);

    let rafId = 0;
    let renderedStage = targetStageRef.current;
    let disposed = false;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });

    if (gl) {
      const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
      const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
      const program = gl.createProgram();

      if (vs && fs && program) {
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);

        if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
          gl.useProgram(program);
          gl.enable(gl.BLEND);
          gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
          gl.disable(gl.DEPTH_TEST);

          const posBuffers = data.positions.map((arr) => {
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
            return buf;
          });
          const colBuffers = data.colors.map((arr) => {
            const buf = gl.createBuffer();
            gl.bindBuffer(gl.ARRAY_BUFFER, buf);
            gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
            return buf;
          });

          const seedBuf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
          gl.bufferData(gl.ARRAY_BUFFER, data.seeds, gl.STATIC_DRAW);

          const dirBuf = gl.createBuffer();
          gl.bindBuffer(gl.ARRAY_BUFFER, dirBuf);
          gl.bufferData(gl.ARRAY_BUFFER, data.dirs, gl.STATIC_DRAW);

          const locPosA = gl.getAttribLocation(program, 'aPosA');
          const locColA = gl.getAttribLocation(program, 'aColA');
          const locPosB = gl.getAttribLocation(program, 'aPosB');
          const locColB = gl.getAttribLocation(program, 'aColB');
          const locSeed = gl.getAttribLocation(program, 'aSeed');
          const locDir = gl.getAttribLocation(program, 'aDir');

          const uMorph = gl.getUniformLocation(program, 'uMorph');
          const uTime = gl.getUniformLocation(program, 'uTime');
          const uBurstAmp = gl.getUniformLocation(program, 'uBurstAmp');
          const uAspect = gl.getUniformLocation(program, 'uAspect');
          const uDpr = gl.getUniformLocation(program, 'uDpr');
          const uReduced = gl.getUniformLocation(program, 'uReduced');
          const uMouse = gl.getUniformLocation(program, 'uMouse');
          const uCenterA = gl.getUniformLocation(program, 'uCenterA');
          const uCenterB = gl.getUniformLocation(program, 'uCenterB');
          const uRotRateA = gl.getUniformLocation(program, 'uRotRateA');
          const uRotRateB = gl.getUniformLocation(program, 'uRotRateB');

          gl.bindBuffer(gl.ARRAY_BUFFER, seedBuf);
          gl.enableVertexAttribArray(locSeed);
          gl.vertexAttribPointer(locSeed, 3, gl.FLOAT, false, 0, 0);

          gl.bindBuffer(gl.ARRAY_BUFFER, dirBuf);
          gl.enableVertexAttribArray(locDir);
          gl.vertexAttribPointer(locDir, 3, gl.FLOAT, false, 0, 0);

          let dpr = 1;
          let aspect = 1;
          const resize = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = window.innerWidth;
            const h = window.innerHeight;
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            aspect = Math.max(0.45, w / Math.max(1, h));
            gl.viewport(0, 0, canvas.width, canvas.height);
          };
          resize();
          window.addEventListener('resize', resize);

          const start = performance.now();
          let lastIdx = -1;

          const render = (now: number) => {
            if (disposed) return;
            const elapsed = (now - start) / 1000;
            const damp = prefersReduced ? 1 : 0.085;
            renderedStage += (targetStageRef.current - renderedStage) * damp;
            mouse.x += (mouse.tx - mouse.x) * 0.08;
            mouse.y += (mouse.ty - mouse.y) * 0.08;

            const clamped = Math.max(0, Math.min(STAGE_COUNT - 1, renderedStage));
            const idx = Math.min(STAGE_COUNT - 2, Math.floor(clamped));
            const localT = clamped - idx;

            if (idx !== lastIdx) {
              gl.bindBuffer(gl.ARRAY_BUFFER, posBuffers[idx]);
              gl.enableVertexAttribArray(locPosA);
              gl.vertexAttribPointer(locPosA, 3, gl.FLOAT, false, 0, 0);

              gl.bindBuffer(gl.ARRAY_BUFFER, colBuffers[idx]);
              gl.enableVertexAttribArray(locColA);
              gl.vertexAttribPointer(locColA, 3, gl.FLOAT, false, 0, 0);

              gl.bindBuffer(gl.ARRAY_BUFFER, posBuffers[idx + 1]);
              gl.enableVertexAttribArray(locPosB);
              gl.vertexAttribPointer(locPosB, 3, gl.FLOAT, false, 0, 0);

              gl.bindBuffer(gl.ARRAY_BUFFER, colBuffers[idx + 1]);
              gl.enableVertexAttribArray(locColB);
              gl.vertexAttribPointer(locColB, 3, gl.FLOAT, false, 0, 0);
              lastIdx = idx;
            }

            gl.clearColor(0, 0, 0, 0);
            gl.clear(gl.COLOR_BUFFER_BIT);

            gl.uniform1f(uMorph, localT);
            gl.uniform1f(uTime, elapsed);
            gl.uniform1f(uBurstAmp, idx === 5 ? 0.18 : 0.95);
            gl.uniform1f(uAspect, aspect);
            gl.uniform1f(uDpr, dpr);
            gl.uniform1f(uReduced, prefersReduced ? 1.0 : 0.0);
            gl.uniform2f(uMouse, mouse.x, mouse.y);
            gl.uniform3fv(uCenterA, data.centers[idx]);
            gl.uniform3fv(uCenterB, data.centers[idx + 1]);
            gl.uniform1f(uRotRateA, STAGE_ROT_RATES[idx]);
            gl.uniform1f(uRotRateB, STAGE_ROT_RATES[idx + 1]);

            gl.drawArrays(gl.POINTS, 0, data.totalCount);
            rafId = window.requestAnimationFrame(render);
          };

          rafId = window.requestAnimationFrame(render);

          return () => {
            disposed = true;
            window.cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('pointermove', onPointerMove);
            document.removeEventListener('pointerleave', onPointerLeave);
            posBuffers.forEach((b) => gl.deleteBuffer(b));
            colBuffers.forEach((b) => gl.deleteBuffer(b));
            gl.deleteBuffer(seedBuf);
            gl.deleteBuffer(dirBuf);
            gl.deleteProgram(program);
            gl.deleteShader(vs);
            gl.deleteShader(fs);
          };
        }
      }
    }

    // Lightweight 2D canvas fallback when WebGL is unavailable
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => {
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerleave', onPointerLeave);
      };
    }

    const resize2d = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize2d();
    window.addEventListener('resize', resize2d);

    const step = 3;
    const render2d = () => {
      if (disposed) return;
      renderedStage += (targetStageRef.current - renderedStage) * (prefersReduced ? 1 : 0.1);
      const clamped = Math.max(0, Math.min(STAGE_COUNT - 1, renderedStage));
      const idx = Math.min(STAGE_COUNT - 2, Math.floor(clamped));
      const t = clamped - idx;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const scale = Math.min(w, h) * 0.28;
      ctx.clearRect(0, 0, w, h);

      const pA = data.positions[idx];
      const pB = data.positions[idx + 1];
      const cA = data.colors[idx];
      for (let i = 0; i < data.totalCount; i += step) {
        const o = i * 3;
        const x = pA[o] + (pB[o] - pA[o]) * t;
        const y = pA[o + 1] + (pB[o + 1] - pA[o + 1]) * t;
        const sx = w * 0.5 + x * scale;
        const sy = h * 0.5 - y * scale;
        const r = Math.round(cA[o] * 255);
        const g = Math.round(cA[o + 1] * 255);
        const b = Math.round(cA[o + 2] * 255);
        ctx.fillStyle = `rgba(${r},${g},${b},0.65)`;
        ctx.fillRect(sx, sy, 2, 2);
      }
      rafId = window.requestAnimationFrame(render2d);
    };
    rafId = window.requestAnimationFrame(render2d);

    return () => {
      disposed = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize2d);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
