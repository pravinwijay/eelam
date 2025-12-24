"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ReligionContent } from "@/types";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronUp } from "lucide-react";

interface ReligionCardProps {
    content: ReligionContent;
    isActive: boolean;
    onClick: () => void;
}

export function ReligionCard({ content, isActive, onClick }: ReligionCardProps) {
    return (
        <div
            className={cn(
                "cursor-pointer rounded-2xl overflow-hidden border transition-all duration-300 ease-in-out",
                isActive
                    ? "bg-white border-primary/20 shadow-xl ring-1 ring-primary/5"
                    : "bg-white border-gray-100 hover:border-gray-200 hover:shadow-md"
            )}
            onClick={onClick}
        >
            <div className="p-8">
                <h3 className={cn(
                    "text-2xl font-bold mb-3 transition-colors duration-300",
                    isActive ? "text-primary" : "text-foreground"
                )}>
                    {content.title}
                </h3>
                <p className="text-gray-500 mb-6 leading-relaxed bg-white">{content.description}</p>

                <div className="flex items-center text-sm font-semibold text-primary tracking-wide">
                    {isActive ? (
                        <span className="flex items-center">Masquer <ChevronUp className="ml-2 w-4 h-4" /></span>
                    ) : (
                        <span className="flex items-center">Découvrir <ChevronDown className="ml-2 w-4 h-4" /></span>
                    )}
                </div>
            </div>

            <AnimatePresence>
                {isActive && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                        className="overflow-hidden bg-gray-50"
                    >
                        <div className="p-8 pt-6 space-y-8 border-t border-gray-100">
                            {content.details.map((detail, idx) => (
                                <div key={idx} className="border-l-2 border-primary/20 pl-6">
                                    <h4 className="font-bold text-foreground mb-2 text-lg">{detail.title}</h4>
                                    <p className="text-gray-600 leading-relaxed">{detail.content}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
