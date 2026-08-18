const lagoonVertex = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uMouseStrength;
  varying vec2 vUv;
  varying float vElevation;

  float wave(vec2 p, float freq, float amp, float speed, vec2 dir) {
    return sin(dot(p, dir) * freq + uTime * speed) * amp;
  }

  void main() {
    vUv = uv;
    vec3 pos = position;

    float e = 0.0;
    e += wave(pos.xz, 0.35, 0.55, 0.6, normalize(vec2(1.0, 0.4)));
    e += wave(pos.xz, 0.65, 0.28, 0.9, normalize(vec2(-0.6, 1.0)));
    e += wave(pos.xz, 1.2, 0.12, 1.4, normalize(vec2(0.8, -0.6)));

    float d = distance(pos.xz, uMouse);
    float ripple = sin(d * 1.6 - uTime * 2.2) * exp(-d * 0.28) * uMouseStrength;
    e += ripple;

    pos.y += e;
    vElevation = e;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export default lagoonVertex;
