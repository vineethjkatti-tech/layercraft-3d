const MAX_RENDER_TRIANGLES = 15000;
const MAX_BINARY_TRIANGLES = 5000000;

// Parse Binary or ASCII STL into centered triangles, bounding box (X/Y/Z mm), and volume (cm³)
export function parseSTLBuffer(buffer) {
  if (!(buffer instanceof ArrayBuffer) || buffer.byteLength === 0) return null;

  const view = new DataView(buffer);
  const triangles = [];
  let isBinary = false;

  if (buffer.byteLength >= 84) {
    const triCount = view.getUint32(80, true);
    if (
      triCount > 0 &&
      triCount <= MAX_BINARY_TRIANGLES &&
      84 + triCount * 50 === buffer.byteLength
    ) {
      isBinary = true;
      for (let i = 0; i < triCount; i++) {
        const offset = 84 + i * 50;
        const v1 = [
          view.getFloat32(offset + 12, true),
          view.getFloat32(offset + 16, true),
          view.getFloat32(offset + 20, true),
        ];
        const v2 = [
          view.getFloat32(offset + 24, true),
          view.getFloat32(offset + 28, true),
          view.getFloat32(offset + 32, true),
        ];
        const v3 = [
          view.getFloat32(offset + 36, true),
          view.getFloat32(offset + 40, true),
          view.getFloat32(offset + 44, true),
        ];
        triangles.push([v1, v2, v3]);
      }
    }
  }

  if (!isBinary) {
    const text = new TextDecoder('utf-8').decode(buffer);
    const vertexRegex =
      /vertex\s+([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s+([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)\s+([+-]?\d*\.?\d+(?:[eE][+-]?\d+)?)/g;
    const verts = [];
    let match;
    while ((match = vertexRegex.exec(text)) !== null) {
      verts.push([parseFloat(match[1]), parseFloat(match[2]), parseFloat(match[3])]);
    }
    for (let i = 0; i + 2 < verts.length; i += 3) {
      triangles.push([verts[i], verts[i + 1], verts[i + 2]]);
    }
  }

  if (triangles.length === 0) return null;

  let minX = Infinity,
    maxX = -Infinity;
  let minY = Infinity,
    maxY = -Infinity;
  let minZ = Infinity,
    maxZ = -Infinity;
  let signedVol = 0;

  for (const [v1, v2, v3] of triangles) {
    for (const v of [v1, v2, v3]) {
      if (v[0] < minX) minX = v[0];
      if (v[0] > maxX) maxX = v[0];
      if (v[1] < minY) minY = v[1];
      if (v[1] > maxY) maxY = v[1];
      if (v[2] < minZ) minZ = v[2];
      if (v[2] > maxZ) maxZ = v[2];
    }
    signedVol +=
      (v1[0] * (v2[1] * v3[2] - v2[2] * v3[1]) +
        v2[0] * (v3[1] * v1[2] - v3[2] * v1[1]) +
        v3[0] * (v1[1] * v2[2] - v1[2] * v2[1])) /
      6.0;
  }

  const dx = Math.max(0.1, maxX - minX);
  const dy = Math.max(0.1, maxY - minY);
  const dz = Math.max(0.1, maxZ - minZ);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const cz = (minZ + maxZ) / 2;
  const maxDim = Math.max(dx, dy, dz);

  // Keep high fidelity up to 15,000 triangles so surfaces don't develop holes
  const step =
    triangles.length > MAX_RENDER_TRIANGLES
      ? Math.ceil(triangles.length / MAX_RENDER_TRIANGLES)
      : 1;
  const centered = [];
  for (let i = 0; i < triangles.length; i += step) {
    const tri = triangles[i];
    centered.push(
      tri.map((v) => [(v[0] - cx) / maxDim, (v[1] - cy) / maxDim, (v[2] - cz) / maxDim])
    );
  }

  return {
    triangles: centered,
    dims: {
      x: Number(dx.toFixed(1)),
      y: Number(dy.toFixed(1)),
      z: Number(dz.toFixed(1)),
    },
    volumeCm3: Math.max(1, Math.round((Math.abs(signedVol) / 1000) * 10) / 10),
  };
}
