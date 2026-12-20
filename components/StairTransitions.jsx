"use client"

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import Stairs from './Stairs'

const StairTransitions = () => {
    const pathname = usePathname()
    const reduceMotion = useReducedMotion()
    if (reduceMotion) return null
  return (
      <>
          <AnimatePresence mode="wait">
              <div key={pathname}>
                  <div className="h-screen w-screen fixed top-0 left-0 right-0 pointer-events-none z-40 flex">
                      <Stairs />
                  </div>
                  <motion.div 
                    className="h-screen w-screen fixed bg-primary top-0 pointer-events-none"
                    initial={{opacity: 1}}
                    animate={{opacity: 0, transition: { delay: 0.5, duration: 0.3, ease: "easeInOut" }}}
                ></motion.div>
              </div>
          </AnimatePresence>
      </>
  )
}

export default StairTransitions