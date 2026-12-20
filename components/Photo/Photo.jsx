"use client";

import { motion, useReducedMotion } from "framer-motion"
import Image from "next/image";

const Photo = () => {
  const reduceMotion = useReducedMotion()
  return (
      <div className="w-full h-full relative">
          <motion.div initial={{opacity: 0}} animate={{opacity: 1,
          transition: {delay: 0.6, duration: 0.4, ease: "easeInOut"}}}>
              {/* image */}
              <motion.div 
                initial={{opacity: 0}} animate={{opacity: 1,
                transition: {delay: 0.6, duration: 0.4, ease: "easeInOut"}}}
                className="w-[298px] h-[298px] xl:w-[518px] xl:h-[518px] mix-blend-lighten
                absolute">
                  <div className="relative w-full h-full rounded-full border-5 border-primary">
                  <Image
                    src="/assets/LinkedInPhotoCircle.png"
                    priority
                    quality={100}
                    fill
                    alt="Julian Mazaira"
                    className="object-contain rounded-full"
                  />
                  </div>
              </motion.div>

              {/* circle */}
              <motion.svg 
                className="w-[300px] xl:w-[518px] h-[300px] xl:h-[518px]"
                fill="transparent"
                viewBox="0 0 510 510"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <motion.circle  
                  cx="253" 
                  cy="253"
                  r="260"
                  stroke="#00ff99"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{strokeDasharray: "24 10 0 0"}}
                  animate={reduceMotion ? undefined : {
                    strokeDasharray: ["15 120 25 25", "16 25 92 72", "4 250 22 22"],
                    rotate: [120, 360]
                  }}
                  transition={{
                    duration: 20, 
                    repeat: Infinity,
                    repeatType: "reverse"
                  }}
                />
              </motion.svg>
          </motion.div>
      </div>
  )
}

export default Photo