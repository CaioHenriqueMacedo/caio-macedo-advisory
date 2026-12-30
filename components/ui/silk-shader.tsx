'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

interface SilkShaderProps {
  className?: string
}

/* Restrained obsidian + crimson silk field: low-opacity backdrop behind editorial copy. */
const SHADER_OPACITY = 0.2
const MAX_DPR = 1.5
const MAX_WIDTH = 1440
const MAX_PIXELS = 1_100_000

const VERTEX_SOURCE = `
attribute vec2 aPosition;

void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}
`

const FRAGMENT_SOURCE = `
precision mediump float;

uniform vec2 uResolution;
uniform float uTime;
uniform vec2 uPointer;

float hash(vec2 p) {
  p = fract(p * vec2(12.9898, 78.233));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    amplitude *= 0.5;
  }
  return value;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uResolution.xy) / min(uResolution.x, uResolution.y);
  float t = uTime * 0.045;

  vec2 warp = p * vec2(1.15, 1.55) + uPointer * 0.16;
  float flow = fbm(warp + vec2(t, -t * 0.55));
  float folds = fbm(warp * 1.9 - uPointer * 0.1 + vec2(-t * 0.7, t * 0.9) + flow * 1.35);

  float silk = smoothstep(0.38, 0.78, folds * 0.7 + flow * 0.45);
  float ridge = smoothstep(0.45, 0.8, folds) * (0.55 + 0.45 * sin(p.x * 2.2 + flow * 3.0 + t * 1.5));
  float litFold = smoothstep(0.44, 0.78, folds) * silk;

  // #0A0A0B, #121214, #260A09 and a restrained #D9231A highlight.
  vec3 obsidian = vec3(0.0392, 0.0392, 0.0431);
  vec3 graphite = vec3(0.0706, 0.0706, 0.0784);
  vec3 umber = vec3(0.1490, 0.0392, 0.0353);
  vec3 crimson = vec3(0.8510, 0.1373, 0.1020);

  vec3 color = mix(obsidian, graphite, silk);
  color = mix(color, umber, smoothstep(0.35, 0.75, flow) * 0.9);
  color = mix(color, crimson, litFold * 0.55);
  color += crimson * ridge * litFold * 0.35;

  float vignette = smoothstep(1.35, 0.2, length(p * vec2(0.92, 1.0)));
  color *= mix(0.45, 1.0, vignette);

  float grain = hash(gl_FragCoord.xy + fract(uTime) * 131.0) - 0.5;
  color += grain * 0.045;

  gl_FragColor = vec4(color, 1.0);
}
`

export function SilkShader({ className }: SilkShaderProps) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let teardown: (() => void) | null = null

    const mount = () => {
      if (teardown) return

      // A fresh canvas per mount keeps strict-mode remounts away from a context
      // that was deliberately lost during cleanup.
      const canvas = document.createElement('canvas')
      canvas.setAttribute('aria-hidden', 'true')
      canvas.style.cssText = `position:absolute;inset:0;display:block;width:100%;height:100%;opacity:${SHADER_OPACITY};`
      host.appendChild(canvas)

      const removeCanvas = () => {
        canvas.remove()
      }

      const gl = canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      })

      if (!gl) {
        removeCanvas()
        return
      }

      const compileShader = (type: number, source: string) => {
        const shader = gl.createShader(type)
        if (!shader) return null
        gl.shaderSource(shader, source)
        gl.compileShader(shader)
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
          gl.deleteShader(shader)
          return null
        }
        return shader
      }

      const vertexShader = compileShader(gl.VERTEX_SHADER, VERTEX_SOURCE)
      const fragmentShader = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SOURCE)
      const program = vertexShader && fragmentShader ? gl.createProgram() : null

      if (!vertexShader || !fragmentShader || !program) {
        if (vertexShader) gl.deleteShader(vertexShader)
        if (fragmentShader) gl.deleteShader(fragmentShader)
        removeCanvas()
        return
      }

      gl.attachShader(program, vertexShader)
      gl.attachShader(program, fragmentShader)
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
        gl.deleteProgram(program)
        gl.deleteShader(vertexShader)
        gl.deleteShader(fragmentShader)
        removeCanvas()
        return
      }

      const buffer = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
      const position = gl.getAttribLocation(program, 'aPosition')
      gl.useProgram(program)
      gl.enableVertexAttribArray(position)
      gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

      const uResolution = gl.getUniformLocation(program, 'uResolution')
      const uTime = gl.getUniformLocation(program, 'uTime')
      const uPointer = gl.getUniformLocation(program, 'uPointer')

      let frame = 0
      let running = false
      let inView = true
      let last = 0
      let elapsed = 0
      const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }

      const resize = () => {
        const rect = canvas.getBoundingClientRect()
        if (rect.width === 0 || rect.height === 0) return
        const budget = Math.min(
          window.devicePixelRatio || 1,
          MAX_DPR,
          MAX_WIDTH / rect.width,
          Math.sqrt(MAX_PIXELS / (rect.width * rect.height)),
        )
        const scale = Math.max(0.5, budget)
        const width = Math.max(1, Math.round(rect.width * scale))
        const height = Math.max(1, Math.round(rect.height * scale))
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width
          canvas.height = height
        }
        gl.viewport(0, 0, width, height)
      }

      const render = (now: number) => {
        if (!running) return
        if (last === 0) last = now
        const delta = Math.min((now - last) / 1000, 0.05)
        last = now
        elapsed += delta
        pointer.x += (pointer.targetX - pointer.x) * 0.045
        pointer.y += (pointer.targetY - pointer.y) * 0.045
        gl.uniform2f(uResolution, canvas.width, canvas.height)
        gl.uniform1f(uTime, elapsed)
        gl.uniform2f(uPointer, pointer.x, pointer.y)
        gl.drawArrays(gl.TRIANGLES, 0, 3)
        frame = window.requestAnimationFrame(render)
      }

      const sync = () => {
        const shouldRun = inView && !document.hidden
        if (shouldRun && !running) {
          running = true
          last = 0
          frame = window.requestAnimationFrame(render)
        } else if (!shouldRun && running) {
          running = false
          window.cancelAnimationFrame(frame)
        }
      }

      const onPointerMove = (event: PointerEvent) => {
        if (event.pointerType === 'touch') return
        const rect = host.getBoundingClientRect()
        if (rect.width === 0 || rect.height === 0) return
        pointer.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2
        pointer.targetY = -(((event.clientY - rect.top) / rect.height - 0.5) * 2)
      }

      const onVisibilityChange = () => sync()

      const onContextLost = (event: Event) => {
        event.preventDefault()
        running = false
        window.cancelAnimationFrame(frame)
      }

      const resizeObserver = new ResizeObserver(resize)
      resizeObserver.observe(host)
      const intersectionObserver = new IntersectionObserver(
        (entries) => {
          inView = entries.some((entry) => entry.isIntersecting)
          sync()
        },
        { threshold: 0 },
      )
      intersectionObserver.observe(host)

      window.addEventListener('pointermove', onPointerMove, { passive: true })
      document.addEventListener('visibilitychange', onVisibilityChange)
      canvas.addEventListener('webglcontextlost', onContextLost)

      resize()
      sync()

      teardown = () => {
        running = false
        window.cancelAnimationFrame(frame)
        resizeObserver.disconnect()
        intersectionObserver.disconnect()
        window.removeEventListener('pointermove', onPointerMove)
        document.removeEventListener('visibilitychange', onVisibilityChange)
        canvas.removeEventListener('webglcontextlost', onContextLost)
        gl.deleteBuffer(buffer)
        gl.deleteProgram(program)
        gl.deleteShader(vertexShader)
        gl.deleteShader(fragmentShader)
        gl.getExtension('WEBGL_lose_context')?.loseContext()
        removeCanvas()
      }
    }

    const unmount = () => {
      teardown?.()
      teardown = null
    }

    const onMotionPreferenceChange = () => {
      if (motionQuery.matches) unmount()
      else mount()
    }

    if (!motionQuery.matches) mount()
    motionQuery.addEventListener('change', onMotionPreferenceChange)

    return () => {
      motionQuery.removeEventListener('change', onMotionPreferenceChange)
      unmount()
    }
  }, [])

  return (
    <div
      ref={hostRef}
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-0 z-0 overflow-hidden bg-obsidian',
        className,
      )}
    />
  )
}
