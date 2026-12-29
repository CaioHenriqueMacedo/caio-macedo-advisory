'use client'

import { motion } from 'framer-motion'
import type { Blueprint as BlueprintData, BlueprintNode } from '@/src/data/portfolio'
import type { Locale } from '@/src/lib/i18n'
import { tx } from '@/src/lib/i18n'
import { cn } from '@/lib/utils'
import { EASE_PRIMARY } from './MotionPrimitives'

const VIEW_W = 720
const NODE_W = 196
const NODE_H = 56
const COL_X = [8, 262, 516] as const
const ROW_STEP = 78
const PAD_Y = 16

interface BlueprintProps {
  blueprint: BlueprintData
  locale: Locale
  ariaLabel: string
  tone?: 'light' | 'dark'
  animated?: boolean
  className?: string
}

export function Blueprint({
  blueprint,
  locale,
  ariaLabel,
  tone = 'light',
  animated = true,
  className,
}: BlueprintProps) {
  const { nodes, edges } = blueprint
  const rows = Math.max(...nodes.map((node) => node.row)) + 1
  const height = PAD_Y * 2 + (rows - 1) * ROW_STEP + NODE_H

  const byId = new Map(nodes.map((node) => [node.id, node]))
  const xOf = (node: BlueprintNode) => COL_X[node.col]
  const yOf = (node: BlueprintNode) => PAD_Y + node.row * ROW_STEP
  const midY = (node: BlueprintNode) => yOf(node) + NODE_H / 2

  const edgePaths = edges.flatMap((edge, index) => {
    const from = byId.get(edge.from)
    const to = byId.get(edge.to)
    if (!from || !to) return []

    if (from.col === to.col) {
      const x = xOf(from) + NODE_W / 2
      const downward = to.row >= from.row
      const y1 = downward ? yOf(from) + NODE_H : yOf(from)
      const y2 = downward ? yOf(to) : yOf(to) + NODE_H
      return [
        {
          key: `${edge.from}-${edge.to}-${index}`,
          d: `M ${x} ${y1} V ${y2}`,
          markX: x,
          markY: y2,
        },
      ]
    }

    const forward = to.col > from.col
    const x1 = forward ? xOf(from) + NODE_W : xOf(from)
    const x2 = forward ? xOf(to) : xOf(to) + NODE_W
    const y1 = midY(from)
    const y2 = midY(to)
    const midX = (x1 + x2) / 2
    return [
      {
        key: `${edge.from}-${edge.to}-${index}`,
        d: `M ${x1} ${y1} H ${midX} V ${y2} H ${x2}`,
        markX: x2,
        markY: y2,
      },
    ]
  })

  return (
    <div className={cn(tone === 'dark' ? 'bp-dark' : 'bp-light', className)}>
      <svg
        viewBox={`0 0 ${VIEW_W} ${height}`}
        role="img"
        aria-label={ariaLabel}
        className="block h-auto w-full"
      >
        <title>{ariaLabel}</title>

        <motion.g
          initial={animated ? { opacity: 0 } : false}
          whileInView={animated ? { opacity: 1 } : undefined}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: EASE_PRIMARY }}
        >
          {edgePaths.map((edge) => (
            <g key={edge.key}>
              <path d={edge.d} fill="none" stroke="var(--bp-line)" strokeWidth={1} />
              <rect
                x={edge.markX - 3}
                y={edge.markY - 3}
                width={6}
                height={6}
                fill="var(--bp-mark)"
              />
            </g>
          ))}
        </motion.g>

        {nodes.map((node, index) => {
          const x = xOf(node)
          const y = yOf(node)
          const label = tx(node.label, locale).toUpperCase()
          const sub = node.sub ? tx(node.sub, locale).toUpperCase() : null

          return (
            <motion.g
              key={node.id}
              initial={animated ? { opacity: 0, y: 12 } : false}
              whileInView={animated ? { opacity: 1, y: 0 } : undefined}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: EASE_PRIMARY, delay: 0.2 + index * 0.055 }}
            >
              <rect
                x={x}
                y={y}
                width={NODE_W}
                height={NODE_H}
                fill={node.accent ? 'var(--bp-fill)' : 'var(--bp-node)'}
                stroke={node.accent ? 'var(--bp-fill)' : 'var(--bp-line)'}
                strokeWidth={1}
              />
              {node.accent ? (
                <rect x={x + NODE_W - 13} y={y + 9} width={5} height={5} fill="var(--bp-mark)" />
              ) : null}
              <text
                x={x + 12}
                y={y + (sub ? 25 : 33)}
                fill={node.accent ? 'var(--bp-fill-ink)' : 'var(--bp-ink)'}
                fontSize={10}
                fontWeight={600}
                letterSpacing="0.07em"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {label}
              </text>
              {sub ? (
                <text
                  x={x + 12}
                  y={y + 41}
                  fill={node.accent ? 'var(--bp-fill-ink)' : 'var(--bp-muted)'}
                  fillOpacity={node.accent ? 0.78 : 1}
                  fontSize={8.5}
                  letterSpacing="0.06em"
                  style={{ fontFamily: 'var(--font-mono)' }}
                >
                  {sub}
                </text>
              ) : null}
            </motion.g>
          )
        })}
      </svg>
    </div>
  )
}
