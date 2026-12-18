import { motion } from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import logoImage from "../../imports/image.png";

interface WelcomeScreenProps {
  onGetStarted: () => void;
}

export function WelcomeScreen({ onGetStarted }: WelcomeScreenProps) {
  return (
    <div className="w-full h-full bg-gradient-to-b from-primary to-accent flex flex-col items-center justify-between p-8 pb-12">
      <div className="flex-1 flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <ImageWithFallback
            src={logoImage}
            alt="LeafShot Logo"
            className="w-48 h-48 object-contain drop-shadow-2xl"
          />
        </motion.div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-center"
        >
          <h1 className="text-white text-4xl mb-4">LeafShot</h1>
          <p className="text-white/90 text-lg max-w-xs">
            Descubre, identifica y aprende sobre el mundo de las plantas
          </p>
        </motion.div>
      </div>

      <motion.button
        type="button"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        onClick={onGetStarted}
        className="w-full bg-white text-primary py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow"
      >
        Comenzar
      </motion.button>
    </div>
  );
}
