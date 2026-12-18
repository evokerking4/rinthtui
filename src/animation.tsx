import { TextAttributes } from "@opentui/core"
import { useEffect, useState } from "react"

export interface LoadingAnimationProps {
  label?: string
  dotCount?: number
  intervalMs?: number
}

export function LoadingAnimation({
  label = "Loading",
  dotCount = 7,
  intervalMs = 180,
}: LoadingAnimationProps) {
  const [visibleDots, setVisibleDots] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setVisibleDots((current) => (current + 1) % (dotCount + 1))
    }, intervalMs)

    return () => clearInterval(interval)
  }, [dotCount, intervalMs])

  const visibleCount = Math.max(0, visibleDots)
  const dots = ".".repeat(visibleCount)
  const spacing = " ".repeat(Math.max(0, dotCount - visibleCount))

  return (
    <box flexDirection="row">
      <text attributes={TextAttributes.BOLD}>{label}</text>
      <text attributes={TextAttributes.DIM}>
        {dots}
        {spacing}
      </text>
    </box>
  )
}

export default LoadingAnimation