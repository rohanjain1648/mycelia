export const organismVertexShader = /* glsl */ `
  attribute float aGlow;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vGlow;

  void main() {
    vGlow = aGlow;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const organismFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform vec3 uGlowColor;
  uniform float uTime;
  uniform float uPulseSpeed;
  uniform float uOpacity;
  uniform float uStrength;
  uniform float uBoost;
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  varying float vGlow;

  void main() {
    vec3 viewDir = normalize(vViewPosition);
    float fresnel = pow(1.0 - max(dot(viewDir, normalize(vNormal)), 0.0), 2.2);
    float pulse = sin(uTime * uPulseSpeed + vGlow * 6.28318) * 0.5 + 0.5;
    vec3 base = mix(uColor * 0.5, uGlowColor, vGlow * 0.6);
    vec3 emissive = uGlowColor * (fresnel * 0.85 + vGlow * 0.4 * pulse) * uStrength;
    emissive += uGlowColor * uBoost * 0.7;
    vec3 color = base + emissive;
    gl_FragColor = vec4(color, uOpacity);
  }
`;

export const nodeVertexShader = /* glsl */ `
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0);
  }
`;

export const nodeFragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  void main() {
    gl_FragColor = vec4(uColor, uOpacity);
  }
`;
