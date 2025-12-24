"use client";

import { motion } from "framer-motion";
import { TimelineEvent } from "@/types";

interface InteractiveTimelineProps {
    events: TimelineEvent[];
}

export function InteractiveTimeline({ events }: InteractiveTimelineProps) {
    return (
        <div className="relative border-l border-gray-200 ml-4 md:ml-12 space-y-12 py-8 my-12">
            {events.map((event, index) => (
                <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="relative pl-8 md:pl-12"
                >
                    {/* Dot on the line */}
                    <div className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-white border-2 border-primary z-10" />

                    {/* Event Card */}
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all">
                        <span className="inline-block px-3 py-1 mb-3 text-xs font-bold text-primary bg-primary/5 rounded-full">
                            {event.year}
                        </span>
                        <h3 className="text-xl font-bold text-foreground mb-2">{event.title}</h3>
                        <p className="text-gray-500 leading-relaxed text-sm md:text-base">
                            {event.description}
                        </p>
                    </div>
                </motion.div>
            ))}
        </div>
    );
}
