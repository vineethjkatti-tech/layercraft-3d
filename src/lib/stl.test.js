import { describe, expect, it } from 'vitest';
import { parseSTLBuffer } from './stl.js';

function makeBinarySTL(triangles) {
  const buffer = new ArrayBuffer(84 + triangles.length * 50);
  const view = new DataView(buffer);
  view.setUint32(80, triangles.length, true);

  triangles.forEach((triangle, index) => {
    const offset = 84 + index * 50;
    triangle.forEach((vertex, vertexIndex) => {
      vertex.forEach((value, axis) => {
        view.setFloat32(offset + 12 + vertexIndex * 12 + axis * 4, value, true);
      });
    });
  });

  return buffer;
}

function makeAsciiSTL(vertices) {
  const body = vertices
    .map(
      ([x, y, z]) =>
        `      vertex ${x} ${y} ${z}\n`
    )
    .join('');
  return new TextEncoder().encode(
    `solid test\n  facet normal 0 0 0\n    outer loop\n${body}    endloop\n  endfacet\nendsolid test\n`
  ).buffer;
}

describe('parseSTLBuffer', () => {
  it('parses a binary STL triangle and reports dimensions', () => {
    const mesh = parseSTLBuffer(
      makeBinarySTL([[[0, 0, 0], [10, 0, 0], [0, 5, 3]]])
    );

    expect(mesh).not.toBeNull();
    expect(mesh.dims).toEqual({ x: 10, y: 5, z: 3 });
    expect(mesh.triangles).toHaveLength(1);
    expect(mesh.volumeCm3).toBeGreaterThanOrEqual(1);
  });

  it('parses an ASCII STL triangle and reports dimensions', () => {
    const mesh = parseSTLBuffer(
      makeAsciiSTL([[0, 0, 0], [10, 0, 0], [0, 5, 3]])
    );

    expect(mesh).not.toBeNull();
    expect(mesh.dims).toEqual({ x: 10, y: 5, z: 3 });
    expect(mesh.triangles).toHaveLength(1);
  });

  it('returns null for data that contains no triangles', () => {
    expect(parseSTLBuffer(new ArrayBuffer(4))).toBeNull();
    expect(parseSTLBuffer(new TextEncoder().encode('not an stl').buffer)).toBeNull();
  });

  it('keeps mesh coordinates normalised for rendering', () => {
    const mesh = parseSTLBuffer(
      makeBinarySTL([[[100, 100, 100], [120, 100, 100], [100, 110, 100]]])
    );

    const xs = mesh.triangles.flat().map((v) => v[0]);
    expect(Math.min(...xs)).toBeGreaterThanOrEqual(-0.55);
    expect(Math.max(...xs)).toBeLessThanOrEqual(0.55);
  });
});
