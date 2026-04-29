'use client'
// /components/ui/AnimatedCounter.js
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

export default function AnimatedCounter({ value, suffix = '', prefix = '', decimals = 0, duration = 2.5 }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })

  return (
    <span ref={ref}>
      {inView ? (
        <CountUp
          start={0}
          end={value}
          duration={duration}
          decimals={decimals}
          suffix={suffix}
          prefix={prefix}
          useEasing
        />
      ) : (
        <span>{prefix}0{suffix}</span>
      )}
    </span>
  )
}
