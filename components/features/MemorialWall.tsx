"use client";

import { motion } from "framer-motion";

export function MemorialWall() {
    const elements = Array.from({ length: 48 }); // Grid size

    return (
        <div className="w-full">
            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-12 gap-4 md:gap-6 p-4">
                {elements.map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0.3 }}
                        animate={{ opacity: [0.3, 0.8, 0.3] }}
                        transition={{
                            duration: 2 + Math.random() * 3,
                            repeat: Infinity,
                            delay: Math.random() * 5,
                            ease: "easeInOut"
                        }}
                        className="group relative aspect-square flex items-center justify-center"
                    >
                        {/* Flame base */}
                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-full bg-orange-600/50 shadow-[0_0_10px_2px_rgba(234,88,12,0.3)] group-hover:bg-orange-500/80 transition-colors duration-500" />

                        {/* Glow effect */}
                        <div className="absolute inset-0 bg-gradient-to-t from-orange-500/10 to-transparent rounded-full blur-md opacity-50 group-hover:opacity-100 transition-opacity" />

                        <span className="sr-only">Lumière de mémoire</span>
                    </motion.div>
                ))}
            </div>
            <p className="text-center text-xs text-white/20 mt-8 font-serif tracking-widest uppercase">
                Chaque lumière est une mémoire
            </p>
        </div>
    );
}
