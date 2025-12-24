"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionTransitionProps {
    children: ReactNode;
    className?: string;
    delay?: number;
}

export function SectionTransition({ children, className, delay = 0 }: SectionTransitionProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay }}
            className={cn("w-full", className)}
        >
            {children}
        </motion.div>
    );
}
