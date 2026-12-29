/** Turns every point around the upright axis and adds a little perspective. */
export const VERTEX_SHADER = `#version 300 es
in vec3 position;
in vec3 normal;
in vec2 uv;
uniform float angle;
uniform float side;
out vec3 vNormal;
out vec2 vUv;

vec3 turn(vec3 point) {
  float c = cos(angle);
  float s = sin(angle);
  vec3 turned = vec3(c * point.x + s * point.z, point.y, c * point.z - s * point.x);
  float tilt = 0.09;
  return vec3(turned.x, cos(tilt) * turned.y - sin(tilt) * turned.z,
    sin(tilt) * turned.y + cos(tilt) * turned.z);
}

void main() {
  vec3 point = turn(vec3(position.xy, position.z * side));
  vNormal = turn(vec3(normal.xy, normal.z * side));
  vUv = uv;
  float w = 1.0 - point.z / 640.0;
  gl_Position = vec4(point.xy / 122.0, -point.z / 300.0 * w, w);
}`;

/** Soft light from the top left. Metal and stones also shine. */
export const FRAGMENT_SHADER = `#version 300 es
precision highp float;
in vec3 vNormal;
in vec2 vUv;
uniform sampler2D picture;
uniform float shine;
out vec4 color;

float noise(vec2 point) {
  return fract(sin(dot(floor(point), vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec4 paint = texture(picture, vUv);
  float opacity = smoothstep(0.35, 0.65, paint.a);
  if (opacity < 0.02) discard;
  vec3 base = paint.rgb / paint.a;
  vec3 normal = normalize(vNormal);
  vec3 light = normalize(vec3(-0.45, 0.6, 0.8));
  float diffuse = max(dot(normal, light), 0.0);
  vec3 cloth = base * (0.5 + 0.62 * diffuse) * (0.95 + 0.08 * noise(vUv * vec2(420.0, 460.0)));
  vec3 mirror = reflect(vec3(0.0, 0.0, -1.0), normal);
  float room = 0.5 + 0.5 * sin(mirror.y * 5.0 + mirror.x * 3.0);
  float spark = pow(max(dot(mirror, light), 0.0), 26.0);
  vec3 metal = base * (0.42 + 0.5 * diffuse + 0.45 * room) + vec3(1.0, 0.94, 0.78) * spark * 0.8;
  vec3 result = min(mix(cloth, metal, shine), 1.0);
  color = vec4(result * opacity, opacity);
}`;
