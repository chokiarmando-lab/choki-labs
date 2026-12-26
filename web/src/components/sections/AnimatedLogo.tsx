"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

const AnimatedLogo = ({ src }: { src: string }) => {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className="justify-self-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, y: reduceMotion ? 0 : [0, -12, 0] }}
      transition={{
        opacity: { duration: 0.6 },
        y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
      }}
      whileHover={{ scale: 1.04 }}
    >
      <Image
        src={src}
        alt=""
        width={320}
        height={400}
        loading="eager"
        className="aspect-4/5 w-64 object-contain object-top [mask-image:linear-gradient(to_bottom,black_70%,transparent)] lg:w-80"
      />
    </motion.div>
  );
};

export default AnimatedLogo;
