"use client";

import { useState } from "react";
import { SectionTransition } from "@/components/features/SectionTransition";
import { GeneralTimeline } from "@/components/history/GeneralTimeline";
import { GenocideTimeline } from "@/components/history/GenocideTimeline";
import { Sparkles, AlertTriangle } from "lucide-react";

export default function AncientHistoryPage() {
    const [activeTab, setActiveTab] = useState<'general' | 'genocide'>('general');

    return (
        <div className="min-h-screen pb-20 bg-white">
            {/* Hero */}
            <section className="relative pt-32 pb-12 px-6 bg-gray-50 border-b border-gray-100">
                <div className="max-w-4xl mx-auto text-center">
                    <SectionTransition>
                        <span className="text-primary font-bold tracking-wider text-sm uppercase mb-4 block">
                            {activeTab === 'general' ? 'Chronologie Historique' : 'Mémoire du Conflit'}
                        </span>
                        <h1 className="text-4xl md:text-6xl font-black text-foreground mb-6 tracking-tight">
                            {activeTab === 'general' ? (
                                <>L'Histoire des <br className="hidden md:block" /> <span className="text-primary">Tamouls d'Eelam</span></>
                            ) : (
                                <>Guerre Civile & <br className="hidden md:block" /> <span className="text-red-600">Allégations de Génocide</span></>
                            )}
                        </h1>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed">
                            {activeTab === 'general'
                                ? "De l'Antiquité à nos jours : une épopée de rois, de commerce et de résilience."
                                : "Chronologie documentée des violences, du conflit armé et des pertes civiles (1983-2009)."
                            }
                        </p>
                    </SectionTransition>

                    {/* Tab Navigation */}
                    <SectionTransition delay={0.1}>
                        <div className="flex flex-col sm:flex-row justify-center gap-4 mt-12">
                            <button
                                onClick={() => setActiveTab('general')}
                                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${activeTab === 'general'
                                        ? "bg-foreground text-white shadow-lg scale-105"
                                        : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                                    }`}
                            >
                                <Sparkles className="w-4 h-4" />
                                Chronologie Complète
                            </button>
                            <button
                                onClick={() => setActiveTab('genocide')}
                                className={`flex items-center justify-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${activeTab === 'genocide'
                                        ? "bg-red-600 text-white shadow-lg scale-105"
                                        : "bg-white border border-gray-200 text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-100"
                                    }`}
                            >
                                <AlertTriangle className="w-4 h-4" />
                                Focus : Guerre & Génocide
                            </button>
                        </div>
                    </SectionTransition>
                </div>
            </section>

            {/* Dynamic Content */}
            <div className="max-w-3xl mx-auto px-6 py-16">
                {activeTab === 'general' ? <GeneralTimeline /> : <GenocideTimeline />}
            </div>
        </div>
    );
}
