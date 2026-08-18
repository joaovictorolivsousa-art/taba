const lagoonFragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  varying float vElevation;
  uniform vec3 uColorDeep;
  uniform vec3 uColorMid;
  uniform vec3 uColorFoam;
  uniform float uTime;

  void main() {
    float e = clamp(vElevation * 0.9 + 0.5, 0.0, 1.0);
    vec3 base = mix(uColorDeep, uColorMid, e);

    float highlight = smoothstep(0.62, 0.95, e);
    base = mix(base, uColorFoam, highlight * 0.55);

    float fresnelLike = pow(1.0 - vUv.y, 2.2);
    base += uColorMid * fresnelLike * 0.12;

    float band = sin(vUv.x * 40.0 + uTime * 0.15) * 0.015;
    base += band;

    gl_FragColor = vec4(base, 1.0);
  }
`;

export default lagoonFragment;
