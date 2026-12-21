import { animate, motion } from 'framer-motion'

const stairAnimation = {
    initial: {
        top: "0%"
    },
    animate: {
        top: "100%"
    },
    exit: {
        top: ["100%", "0%"]
    }
}

const reverseIndex = (index) => {
    const totalSteps = 6;
    return totalSteps - index -1
}

const Stairs = () => {
  return (
    <>
        {/* 
        render 6 motion divs each representing a step of the stairs. 
        Each div will have the same animation defined by the stairsAnimation object.
        The delay for each div is calculated sinamically based on it's revered index
        creating a staggered effect with decreasing delay for each subsequent step. 
        */}
        {[...Array(6)].map((_, index) => {
            return (
                <motion.div 
                    key={index} 
                    variants={stairAnimation} 
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    transition={{
                        duration: 0.3,
                        ease: "easeInOut",
                        delay: reverseIndex(index) * 0.05
                    }}
                    className="h-full w-full bg-[#232329] relative shadow-[inset_0_2px_0_rgba(0,255,153,0.55)]"
                ></motion.div>
            )
        })}
    </>
  )
}

export default Stairs