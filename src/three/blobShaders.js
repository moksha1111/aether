// GLSL noise + shader strings for the hero blob.
// Vertex: 3D simplex noise displaces the sphere; mouse adds a directional pulse.
// Fragment: iridescent gradient driven by fresnel + position bands.

export const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform float uIntensity;

  varying vec3 vNormal;
  varying vec3 vPos;
  varying float vDistort;

  // Ashima simplex noise 3D
  vec3 mod289(vec3 x){return x - floor(x * (1.0/289.0)) * 289.0;}
  vec4 mod289(vec4 x){return x - floor(x * (1.0/289.0)) * 289.0;}
  vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
  vec4 taylorInvSqrt(vec4 r){return 1.79284291400159 - 0.85373472095314 * r;}

  float snoise(vec3 v){
    const vec2 C = vec2(1.0/6.0, 1.0/3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i  = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
              i.z + vec4(0.0, i1.z, i2.z, 1.0))
            + i.y + vec4(0.0, i1.y, i2.y, 1.0))
            + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ *ns.x + ns.yyyy;
    vec4 y = y_ *ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0)*2.0 + 1.0;
    vec4 s1 = floor(b1)*2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2,p2), dot(p3,p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m*m, vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3)));
  }

  void main() {
    vec3 pos = position;
    float t = uTime * 0.35;
    float n  = snoise(pos * 1.15 + vec3(t, t*0.7, t*0.3));
    float n2 = snoise(pos * 2.6  + vec3(-t*0.5, t*0.9, t*0.6));
    float distort = n * 0.32 + n2 * 0.14;

    // Cursor adds a pull from the mouse direction.
    vec3 mDir = normalize(vec3(uMouse, 0.55));
    float pull = max(dot(normalize(pos), mDir), 0.0);
    distort += pow(pull, 2.0) * 0.18 * uIntensity;

    pos += normal * distort;

    vDistort = distort;
    vNormal = normalize(normalMatrix * normal);
    vPos = pos;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const fragmentShader = /* glsl */ `
  uniform float uTime;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying float vDistort;

  void main() {
    vec3 col1 = vec3(0.784, 1.000, 0.239); // glow (lime)
    vec3 col2 = vec3(1.000, 0.361, 0.541); // plasma (pink)
    vec3 col3 = vec3(0.361, 0.910, 1.000); // cyan
    vec3 dark = vec3(0.027, 0.027, 0.043);

    float fresnel = pow(1.0 - abs(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0))), 2.2);

    float band = sin(vPos.y * 2.6 + uTime * 0.5) * 0.5 + 0.5;
    vec3 a = mix(col1, col2, band);
    vec3 b = mix(a, col3, smoothstep(-0.3, 0.5, vDistort));

    vec3 base = mix(dark, b, fresnel * 1.35);
    // soft inner glow on calm patches
    base += col1 * smoothstep(0.4, 0.0, abs(vDistort)) * 0.06;

    gl_FragColor = vec4(base, 1.0);
  }
`;
