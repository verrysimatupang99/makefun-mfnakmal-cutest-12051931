const pngSignature = Uint8Array.from([137, 80, 78, 71, 13, 10, 26, 10]);

export interface ArtifactConstraints {
  width: number;
  height: number;
  maxBytes: number;
}

export function assertValidPngArtifact(bytes: Uint8Array, constraints: ArtifactConstraints): void {
  if (bytes.length > constraints.maxBytes) {
    throw new Error(`entry image is ${bytes.length} bytes, above the ${constraints.maxBytes}-byte cap`);
  }
  if (bytes.length < 33) throw new Error('entry image is too short to be a whole PNG');
  for (let i = 0; i < pngSignature.length; i++) {
    if (bytes[i] !== pngSignature[i]) throw new Error('entry image does not start with a PNG signature');
  }
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const ihdrLength = view.getUint32(8);
  const ihdrType = String.fromCharCode(bytes[12], bytes[13], bytes[14], bytes[15]);
  if (ihdrLength !== 13 || ihdrType !== 'IHDR') throw new Error('entry image lacks a leading PNG IHDR chunk');
  const width = view.getUint32(16);
  const height = view.getUint32(20);
  if (width !== constraints.width || height !== constraints.height) {
    throw new Error(`entry image is ${width}x${height}, not ${constraints.width}x${constraints.height}`);
  }
  const iendType = String.fromCharCode(
    bytes[bytes.length - 8],
    bytes[bytes.length - 7],
    bytes[bytes.length - 6],
    bytes[bytes.length - 5],
  );
  if (iendType !== 'IEND') throw new Error('entry image is missing its final PNG IEND chunk');
}
