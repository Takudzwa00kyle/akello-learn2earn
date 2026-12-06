import { motion, useReducedMotion } from 'framer-motion'
import type { HTMLMotionProps } from 'framer-motion'

function MotionCard({ className = '', ...props }: HTMLMotionProps<'article'>) {
  const prefersReducedMotion = useReducedMotion()
  return (
    <motion.article
      {...props}
      initial={false}
      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.18, ease: 'easeOut' }}
      className={`ui-card ui-motion-card${className ? ` ${className}` : ''}`}
    />
  )
}

export default MotionCard
