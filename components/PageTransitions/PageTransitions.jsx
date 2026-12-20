"use client";

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { usePathname } from 'next/navigation';

import React from 'react'

const PageTransitions = ({children}) => {
    const pathname = usePathname()
    const reduceMotion = useReducedMotion()
  return (
    <AnimatePresence>
        <div key={pathname}>
            {!reduceMotion && <motion.div
                initial={{opacity: 1}}
                animate={{
                    opacity: 0,
                    transition: { delay: 0.5, duration: 0.3, ease: "easeInOut" },
                }}
                className="h-screen w-screen fixed bg-primary top-0 pointer-events-none"
            />}
            {children}
        </div>
       
    </AnimatePresence>
  )
}

export default PageTransitions