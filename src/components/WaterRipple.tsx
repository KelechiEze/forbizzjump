import { useEffect, useRef } from "react";

interface WaterRippleProps {
  imageSrc: string;
}

export default function WaterRipple({ imageSrc }: WaterRippleProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Use WebGL for 100% crisp, native resolution rendering with zero blur
    const gl = canvas.getContext("webgl", { alpha: false, depth: false, antialias: true });
    if (!gl) {
      console.warn("WebGL not supported, falling back to static presentation.");
      return;
    }

    let animationFrameId: number;
    let img = new Image();
    img.crossOrigin = "anonymous";
    img.src = imageSrc;

    // Fluid simulation resolution (perfectly sized for ultra-smooth wave propagation)
    const simWidth = 256;
    const simHeight = 144;
    const simSize = simWidth * simHeight;

    // Simulation states
    let currentBuffer = new Float32Array(simSize);
    let nextBuffer = new Float32Array(simSize);
    const heightmapData = new Uint8Array(simSize);

    // Setup WebGL shaders
    const vsSource = `
      attribute vec2 aPosition;
      varying vec2 vUV;
      void main() {
        vUV = aPosition * 0.5 + 0.5;
        vUV.y = 1.0 - vUV.y; // Flip Y for WebGL texture coordinates
        gl_Position = vec4(aPosition, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision highp float;
      varying vec2 vUV;
      uniform sampler2D uTexture;
      uniform sampler2D uHeightmap;
      uniform vec2 uScale;
      uniform vec2 uTexelSize;

      void main() {
        // Map heightmap UV directly (fits entire viewport)
        float hLeft   = texture2D(uHeightmap, vUV - vec2(uTexelSize.x, 0.0)).r;
        float hRight  = texture2D(uHeightmap, vUV + vec2(uTexelSize.x, 0.0)).r;
        float hTop    = texture2D(uHeightmap, vUV - vec2(0.0, uTexelSize.y)).r;
        float hBottom = texture2D(uHeightmap, vUV + vec2(0.0, uTexelSize.y)).r;

        // Compute refractive spatial derivatives
        // Wave state is centered around 0.5 in the heightmap texture
        float dx = hRight - hLeft;
        float dy = hBottom - hTop;

        // Subtle, organic refraction offset (feels super natural and silky)
        vec2 refractOffset = vec2(dx, dy) * 0.025;

        // Correct texture UV for perfect CSS 'background-size: cover'
        vec2 centeredUV = vUV - 0.5;
        vec2 correctedUV = centeredUV * uScale + 0.5;

        // Sample the crystal-clear background image with the refraction offset applied
        vec2 sampleUV = clamp(correctedUV + refractOffset, 0.0, 1.0);
        vec4 color = texture2D(uTexture, sampleUV);

        // Add sleek specular highlights along active wave slopes
        float slope = dx * dx + dy * dy;
        if (slope > 0.0001) {
          float specular = min(0.06, slope * 3.5);
          // Red-tinted shimmer matching Fuel's high-contrast theme
          color.rgb += vec3(specular * 1.6, specular * 0.4, specular * 0.4);
        }

        gl_FragColor = color;
      }
    `;

    // Helper to compile shaders
    const compileShader = (source: string, type: number): WebGLShader | null => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Shader compilation error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(vsSource, gl.VERTEX_SHADER);
    const fs = compileShader(fsSource, gl.FRAGMENT_SHADER);
    const program = gl.createProgram();
    if (vs && fs && program) {
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        console.error("Program linking error:", gl.getProgramInfoLog(program));
      }
    }

    // Set up viewport positions
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    // Create high-res source image texture
    const backgroundTexture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, backgroundTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    // Create wave heightmap texture
    const heightmapTexture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, heightmapTexture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);

    let isImageLoaded = false;
    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, backgroundTexture);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      isImageLoaded = true;
      handleResize();
    };

    // Responsive Canvas Sizing
    let width = canvas.clientWidth;
    let height = canvas.clientHeight;
    let uScaleX = 1;
    let uScaleY = 1;

    const handleResize = () => {
      if (!canvas || !gl) return;
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);

      // Recalculate aspect-ratio scale for perfect non-stretching cover behavior
      if (isImageLoaded && img.width > 0 && img.height > 0) {
        const imageAspect = img.width / img.height;
        const canvasAspect = width / height;
        if (canvasAspect > imageAspect) {
          uScaleX = 1;
          uScaleY = imageAspect / canvasAspect;
        } else {
          uScaleX = canvasAspect / imageAspect;
          uScaleY = 1;
        }
      }
    };

    window.addEventListener("resize", handleResize);
    handleResize();

    // Interaction states
    const isHovering = { current: false };
    let targetX = -1;
    let targetY = -1;
    let currentX = -1;
    let currentY = -1;
    let lastInjectedX = -1;
    let lastInjectedY = -1;

    // Trigger drops smoothly inside the height buffer
    const triggerDrop = (cx: number, cy: number, radius: number = 2, strength: number = 8) => {
      const simX = Math.floor((cx / width) * simWidth);
      const simY = Math.floor((cy / height) * simHeight);

      if (simX < 0 || simX >= simWidth || simY < 0 || simY >= simHeight) return;

      for (let y = -radius; y <= radius; y++) {
        for (let x = -radius; x <= radius; x++) {
          if (x * x + y * y <= radius * radius) {
            const nx = simX + x;
            const ny = simY + y;
            if (nx >= 0 && nx < simWidth && ny >= 0 && ny < simHeight) {
              currentBuffer[ny * simWidth + nx] = -strength;
            }
          }
        }
      }
    };

    // Track mouse movement smoothly
    const handleMouseMove = (e: MouseEvent) => {
      isHovering.current = true;
      const rect = canvas.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
    };

    const handleMouseEnter = (e: MouseEvent) => {
      isHovering.current = true;
      const rect = canvas.getBoundingClientRect();
      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;
      // Initialize immediately to avoid initial splash jumps
      currentX = targetX;
      currentY = targetY;
      lastInjectedX = targetX;
      lastInjectedY = targetY;
    };

    const handleMouseLeave = () => {
      isHovering.current = false;
      targetX = -1;
      targetY = -1;
      currentX = -1;
      currentY = -1;
      lastInjectedX = -1;
      lastInjectedY = -1;
    };

    const parentContainer = canvas.parentElement;
    if (parentContainer) {
      parentContainer.addEventListener("mousemove", handleMouseMove);
      parentContainer.addEventListener("mouseenter", handleMouseEnter);
      parentContainer.addEventListener("mouseleave", handleMouseLeave);
    }

    // Animation Loop
    const render = () => {
      if (!isImageLoaded || !program) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      // Smooth Lerp for Cursor Position to create a silky, physics-driven trailing wake
      if (isHovering.current && targetX !== -1 && targetY !== -1) {
        if (currentX === -1) {
          currentX = targetX;
          currentY = targetY;
        } else {
          // Weighted LERP produces elegant trailing flow behind cursor
          currentX += (targetX - currentX) * 0.12;
          currentY += (targetY - currentY) * 0.12;
        }

        // Only inject waves if there is active movement (smooth drag flow)
        if (lastInjectedX !== -1 && lastInjectedY !== -1) {
          const dist = Math.hypot(currentX - lastInjectedX, currentY - lastInjectedY);
          if (dist > 3) {
            triggerDrop(currentX, currentY, 2, 7.5);
            lastInjectedX = currentX;
            lastInjectedY = currentY;
          }
        } else {
          lastInjectedX = currentX;
          lastInjectedY = currentY;
        }
      }

      // 1. CPU wave propagation simulation
      let maxEnergy = 0;
      for (let y = 1; y < simHeight - 1; y++) {
        const rowOffset = y * simWidth;
        for (let x = 1; x < simWidth - 1; x++) {
          const idx = rowOffset + x;

          nextBuffer[idx] = (
            currentBuffer[idx - 1] +
            currentBuffer[idx + 1] +
            currentBuffer[idx - simWidth] +
            currentBuffer[idx + simWidth]
          ) * 0.5 - nextBuffer[idx];

          // Damping factor for smooth decay
          nextBuffer[idx] *= 0.975;

          const absEnergy = Math.abs(nextBuffer[idx]);
          if (absEnergy > maxEnergy) {
            maxEnergy = absEnergy;
          }
        }
      }

      // Ping-pong buffers
      const temp = currentBuffer;
      currentBuffer = nextBuffer;
      nextBuffer = temp;

      // Map wave values to 8-bit heightmap data (center around 128)
      for (let i = 0; i < simSize; i++) {
        const val = Math.floor(currentBuffer[i] * 12.0 + 128);
        heightmapData[i] = Math.max(0, Math.min(255, val));
      }

      // 2. GPU Render Pass
      gl.useProgram(program);

      // Set scale and texel uniforms
      const uScale = gl.getUniformLocation(program, "uScale");
      gl.uniform2f(uScale, uScaleX, uScaleY);

      const uTexelSize = gl.getUniformLocation(program, "uTexelSize");
      gl.uniform2f(uTexelSize, 1.0 / simWidth, 1.0 / simHeight);

      // Bind heightmap texture
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, heightmapTexture);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.LUMINANCE,
        simWidth,
        simHeight,
        0,
        gl.LUMINANCE,
        gl.UNSIGNED_BYTE,
        heightmapData
      );
      gl.uniform1i(gl.getUniformLocation(program, "uHeightmap"), 0);

      // Bind crisp background image texture
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, backgroundTexture);
      gl.uniform1i(gl.getUniformLocation(program, "uTexture"), 1);

      // Set up attributes and draw
      const positionLoc = gl.getAttribLocation(program, "aPosition");
      gl.enableVertexAttribArray(positionLoc);
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.vertexAttribPointer(positionLoc, 2, gl.FLOAT, false, 0, 0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      if (parentContainer) {
        parentContainer.removeEventListener("mousemove", handleMouseMove);
        parentContainer.removeEventListener("mouseenter", handleMouseEnter);
        parentContainer.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [imageSrc]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
