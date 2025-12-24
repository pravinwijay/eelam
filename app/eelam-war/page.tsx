"use client";

import { InteractiveTimeline } from "@/components/features/InteractiveTimeline";
import { MemorialWall } from "@/components/features/MemorialWall";
import { SectionTransition } from "@/components/features/SectionTransition";
import { timelineEvents } from "@/lib/data/timeline";
import { CSSProperties } from "react";

export default function EelamWarPage() {
    const warEvents = timelineEvents.filter(e => ["war", "post-war"].includes(e.category));

    return (
        // Clean Dark Mode
        <div
            className="bg-black min-h-screen text-white pb-32 pt-20"
            style={{
                "--foreground": "#ffffff",
                "--background": "#000000",
            } as CSSProperties}
        >

            {/* Intro */}
            <section className="max-w-4xl mx-auto px-6 py-20 text-center">
                <SectionTransition>
                    <span className="inline-block px-3 py-1 bg-white/10 rounded-full text-xs font-medium tracking-wider mb-8 text-gray-400 uppercase">
                        Archives de la mémoire
                    </span>
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-white">
                        Guerre & Génocide
                    </h1>
                    <p className="text-xl text-gray-400 leading-relaxed mb-12">
                        Une documentation factuelle des événements qui ont conduit à la tragédie de Mullivaikkal.
                    </p>
                </SectionTransition>
            </section>

            {/* Timeline */}
            <section className="max-w-5xl mx-auto px-6 mb-32">
                <div className="border-t border-white/10 pt-16">
                    <h2 className="text-2xl font-bold mb-12 text-white">Chronologie</h2>
                    {/* We pass a prop or context to force dark mode styles if needed, 
              but for now we rely on the component inheriting colors nicely or we adjust the component to handle dark mode context better.
              Since we overwrote Timeline to be white-based, we might need a wrapper or specifically dark-mode supportive CSS.
              Let's wrap it in a light container for contrast or adjust styles. 
              Actually, for a "modern" look, inverted colors work well. 
              Let's make a container that provides the right context.
           */}
                    <div className="bg-white rounded-2xl p-8 text-black">
                        <InteractiveTimeline events={warEvents} />
                    </div>
                </div>
            </section>

            {/* Mullivaikkal */}
            <section className="border-t border-white/10 py-32 bg-red-600/5">
                <div className="max-w-3xl mx-auto px-6 text-center">
                    <SectionTransition>
                        <h2 className="text-4xl font-bold mb-6 text-red-500">Mullivaikkal (2009)</h2>
                        <p className="text-xl text-gray-300 leading-loose">
                            Mai 2009. La fin sanglante de la guerre civile.
                            Des dizaines de milliers de vies civiles perdues dans la "Zone de non-feu".
                            Une blessure qui définit la diaspora tamoule d'aujourd'hui.
                        </p>
                    </SectionTransition>
                </div>
            </section>

            {/* Memorial */}
            <section className="max-w-6xl mx-auto px-6 py-24">
                <SectionTransition>
                    <div className="text-center mb-16">
                        <h2 className="text-2xl font-bold text-gray-500 mb-2 uppercase tracking-widest">Mur du Souvenir</h2>
                    </div>

                    <div className="bg-white/5 rounded-3xl p-8 md:p-12 border border-white/10 backdrop-blur-md">
                        <MemorialWall />
                    </div>
                </SectionTransition>
            </section>
        </div>
    );
}
