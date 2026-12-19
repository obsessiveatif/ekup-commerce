import {
  ShaderMount,
  ditheringFragmentShader,
  DitheringShapes,
  DitheringTypes,
  defaultPatternSizing,
  ShaderFitOptions,
  getShaderColorFromString,
} from "@paper-design/shaders";

// Paper noktalama efektini React gerektirmeden başlat.
export function mountCTADithering(host) {
  const sizing = defaultPatternSizing;
  return new ShaderMount(
    host,
    ditheringFragmentShader,
    {
      u_colorBack: getShaderColorFromString("#00000000"),
      u_colorFront: getShaderColorFromString("#D9803A"),
      u_shape: DitheringShapes.warp,
      u_type: DitheringTypes["4x4"],
      u_pxSize: 2,
      u_fit: ShaderFitOptions[sizing.fit],
      u_scale: 0.6,
      u_rotation: sizing.rotation,
      u_offsetX: sizing.offsetX,
      u_offsetY: sizing.offsetY,
      u_originX: sizing.originX,
      u_originY: sizing.originY,
      u_worldWidth: sizing.worldWidth,
      u_worldHeight: sizing.worldHeight,
    },
    undefined,
    0,
    0,
    1,
    1920 * 1080,
  );
}
