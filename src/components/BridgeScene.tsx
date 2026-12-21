import { useEffect, useRef } from 'react'
import { useInView } from 'framer-motion'

// Repère de la maquette. Les rives, les piles et le garde-corps restent fixes.
const water = new Path2D(`
  M555 695 Q800 610 1064 533 L1052 516 960 504 960 539 930 539 930 492
  835 504 858 526 848 535 689 541 764 574 748 585 639 597 667 627 653 637 543 664 Z
  M970 810 Q980 762 1007 728 L1007 747 1065 747 1065 689 1146 650 1146 701
  1212 701 1212 645 1260 643 1264 602 1282 574 1357 610 1321 627 1321 640
  Q1242 661 1235 700 Q1243 719 1368 749 L1440 788 1440 810 Z
`)

// Fenêtres de ciel derrière les arches.
const sky = new Path2D(`
  M0 0 H721 Q628 52 590 184 L628 194 650 149 672 174 660 264 712 291 727 313 H0 Z
  M854 313 Q829 175 981 147 Q1160 117 1153 325 L863 365 Z
  M999 0 H1440 V277 L1340 288 Q1240 127 1110 89 Z
`)

const tau = 2 * Math.PI
const ripples = [[540, 493, 530, 194], [973, 576, 468, 235]].flatMap(
  ([left, top, width, height]) => Array.from({ length: 950 }, (_, i) => ({
    x: left + (i * 197.23 + Math.sin(i * 83) * 47 + 47) % width,
    y: top + (i * 43.73 + Math.cos(i * 37) * 23 + 23) % height,
    size: .3 + (i % 7) * .12,
  })),
)

function reflections(ctx: CanvasRenderingContext2D, time: number) {
  ctx.save()
  ctx.clip(water)
  ctx.lineCap = 'round'
  // Deux trains de vagues se croisent. Leur pente module la lumière réfléchie.
  for (const { x, y, size } of ripples) {
    const a = x * .027 + y * .21 - time * 2.4
    const b = x * .049 - y * .33 + time * 1.65
    const slope = (Math.sin(a) + Math.cos(b)) / 2
    const crest = Math.abs(slope)
    if (crest < .32) continue
    const u = x + 5 * Math.sin(b)
    const v = y + 2.2 * Math.cos(a)
    const length = (y - 370) * size * (.018 + .027 * crest)
    ctx.globalAlpha = crest ** 4 * (slope > 0 ? .8 : .46)
    ctx.strokeStyle = slope < 0 ? '#002a31' : crest > .91 ? '#ffebbd' : '#81f4e3'
    ctx.lineWidth = .55 + size * 1.15
    ctx.beginPath()
    ctx.moveTo(u, v)
    ctx.quadraticCurveTo(u + length * .5, v + slope * size * 1.3, u + length, v - 1)
    ctx.stroke()
  }
  for (const [x, y, delay] of [[789, 566, 0], [1154, 754, 2.6], [1294, 620, 5]]) {
    for (let i = 0; i < 3; i++) {
      const age = (time + delay + 8 - i * .38) % 8
      if (age > 3) continue
      ctx.globalAlpha = .67 * Math.sin(Math.PI * age / 3)
      ctx.strokeStyle = '#b2fff2'
      ctx.lineWidth = 1.6 - age * .3
      ctx.beginPath()
      ctx.ellipse(x, y, age * 30, age * 5, -.05, 0, tau)
      ctx.stroke()
    }
  }
  ctx.restore()
}

function gulls(ctx: CanvasRenderingContext2D, time: number) {
  ctx.save()
  ctx.clip(sky)
  ctx.fillStyle = '#093e42'
  // Chaque oiseau alterne battements et vol plané à son propre rythme.
  for (const [i, offset] of [0, 68, 115, 154, 216].entries()) {
    const x = 1490 - (time % 21) * 92 + offset
    if (x < 270 || x > 1470) continue
    const y = 93 + 135 * Math.exp(-(((x - 1010) / 294) ** 2)) + 21 * Math.sin(i * 4 + time * .63)
    const phase = time * (8.2 + i * .27) + i * 4
    const flap = Math.sin(phase) * Math.max(0, Math.sin(time * 1.7 + i))
    const size = 1.15 - i * .11
    ctx.save()
    ctx.globalAlpha = Math.min(1, (x - 270) / 120) * (.94 - i * .07)
    ctx.translate(x, y + flap * 1.6)
    ctx.scale(size, size)
    ctx.rotate(.17 * Math.cos(time + i))
    ctx.beginPath()
    ctx.ellipse(0, 0, 5, 1.55, 0, 0, tau)
    for (const side of [-1, 1]) {
      const tip = -5 + flap * 13
      ctx.moveTo(-2, 0)
      ctx.quadraticCurveTo(side * 7, tip * .72 - 5, side * 18, tip)
      ctx.quadraticCurveTo(side * 9, tip * .68 - 1, 2, 1)
    }
    ctx.fill()
    ctx.restore()
  }
  ctx.restore()
}

export default function BridgeScene({ paused, cables }: { paused: boolean, cables: string[] }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const visible = useInView(ref)
  const elapsed = useRef(0)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx || !visible || paused) return
    const strings = new Path2D(cables.join(' '))
    let frame: number
    let last = performance.now()
    function draw(now: number) {
      frame = requestAnimationFrame(draw)
      if (!ctx || now - last < 32) return
      elapsed.current += Math.min(now - last, 80) / 1000
      last = now
      ctx.clearRect(0, 0, 1440, 810)
      reflections(ctx, elapsed.current)
      gulls(ctx, elapsed.current)
      // Les oiseaux passent derrière les haubans.
      ctx.save()
      ctx.globalCompositeOperation = 'destination-out'
      ctx.lineWidth = 2.5
      ctx.stroke(strings)
      ctx.restore()
    }
    frame = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(frame)
  }, [paused, visible, cables])

  return <canvas ref={ref} className="bridge-scene" width="1440" height="810" />
}
