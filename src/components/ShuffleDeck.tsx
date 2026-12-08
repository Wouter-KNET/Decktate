import { motion } from "motion/react";
import { FaceDownCard } from "./FaceDownCard";
import { SHUFFLE_ANIMATION_DURATION_SEC, SHUFFLE_DELAY_STEP_SEC } from "../constants";

export function ShuffleDeck() {
  const cards = Array.from({ length: 7 });

  return (
    <>
      {cards.map((_, i) => {
        const isTopCard = i === cards.length - 1;
        
        // Pseudo-random but deterministic variables for each card
        const isLeft = i % 2 === 0;
        const randX = (i * 17) % 25 + 75; 
        
        // Ensure left goes to negative X, right goes to positive X
        const xOffsetOut = isLeft ? `-${randX}%` : `${randX}%`;
        
        const randY = (i * 23) % 20 - 10;
        const yOffsetOut = `${randY}%`;

        const rotateDir = (i * 13) % 3 === 0 ? 1 : -1;
        const randRot = ((i * 11) % 25 + 5) * rotateDir;

        const delay = (i % 5) * SHUFFLE_DELAY_STEP_SEC;
        
        // Original Z-index shuffle using Z translate
        const startZ = 10 + i;
        // make sure the top card (6) ends up behind exactly half the cards
        // by pushing the non-left cards forward
        const endZ = isLeft ? 10 + i : 20 + i;

        // Individual animated card in the shuffle sequence
        return (
          <motion.div
            key={i}
            className="absolute inset-0 w-full h-full"
            initial={{ opacity: 1, scale: 1, x: 0, y: 0, rotateZ: 0, z: startZ }}
            animate={{
              opacity: 1,
              x: ["0%", xOffsetOut, xOffsetOut, "0%"],
              y: ["0%", yOffsetOut, yOffsetOut, "0%"],
              rotateZ: [0, randRot, randRot, 0],
              z: [startZ, startZ, endZ, endZ],
              scale: 1
            }}
            transition={{
              duration: SHUFFLE_ANIMATION_DURATION_SEC,
              delay: delay,
              ease: "easeInOut",
              times: [0, 0.4, 0.4, 1]
            }}
          >
            <FaceDownCard isShuffling={true} />
          </motion.div>
        );
      })}
    </>
  );
}
