import { SectionTransition } from "@/components/features/SectionTransition";
import { ArrowDown } from "lucide-react";

export function GeneralTimeline() {
    return (
        <div className="space-y-20">
            {/* 1. Antiquité */}
            <SectionTransition delay={0.1}>
                <div className="relative border-l-2 border-gray-200 pl-8 md:pl-12 py-2">
                    <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-sm" />
                    <h2 className="text-3xl font-bold text-foreground mb-6">Antiquité et haut Moyen Âge</h2>
                    <div className="space-y-6 text-gray-700 leading-relaxed">
                        <p>
                            Les Tamouls du Sri Lanka (Eelam Tamils) sont présents dans l’île depuis l’Antiquité.
                            Sources littéraires et archéologiques mentionnent des ports tamouls au nord (Kudiramalai, Kandarodai, Vallipuram) servant de comptoirs dès le IIᵉ s. av. n.è.
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-gray-600">
                            <li><strong>177–155 av. n.è.</strong> : Deux rois tamouls usurpent le trône d’Anuradhapura pendant 22 ans.</li>
                            <li><strong>145–101 av. n.è.</strong> : Règne d’Elara, roi tamoul présenté comme juste même dans les chroniques cinghalaises.</li>
                            <li><strong>VIIᵉ–XIᵉ siècles</strong> : Arrivée massive de soldats et colons tamouls. Les documents cinghalais mentionnent des “villages tamouls” (<em>Demel-gam-bim</em>).</li>
                        </ul>
                    </div>
                </div>
            </SectionTransition>

            {/* 2. Chola */}
            <SectionTransition delay={0.2}>
                <div className="relative border-l-2 border-gray-200 pl-8 md:pl-12 py-2">
                    <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-300 border-4 border-white" />
                    <h2 className="text-3xl font-bold text-foreground mb-6">Période Chola</h2>
                    <div className="space-y-6 text-gray-700 leading-relaxed">
                        <p>
                            <strong>993–1017</strong> : L’empire Chola de l’Inde du Sud envahit le Sri Lanka et contrôle une partie de l’île, renforçant la présence militaire et administrative tamoule.
                        </p>
                        <p>
                            Même après la reprise du pouvoir par des dynasties cinghalaises (XIᵉ–XIIᵉ siècles), les troupes, marchands et paysans tamouls restent nombreux dans le nord et l’est.
                        </p>
                    </div>
                </div>
            </SectionTransition>

            {/* 3. Jaffna Kingdom */}
            <SectionTransition delay={0.3}>
                <div className="relative border-l-2 border-gray-200 pl-8 md:pl-12 py-2">
                    <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-sm" />
                    <h2 className="text-3xl font-bold text-foreground mb-6">Royaume de Jaffna (1215 - 1619)</h2>
                    <div className="bg-orange-50 p-6 rounded-2xl mb-6 border border-orange-100">
                        <p className="text-orange-900 italic font-medium">
                            "Une civilisation maritime, gardienne du shivaïsme et de la culture tamoule."
                        </p>
                    </div>
                    <div className="space-y-6 text-gray-700 leading-relaxed">
                        <p>
                            Fondé suite à l'invasion de Magha de Kalinga (1215) et consolidé par la dynastie Aryacakravarti (c. 1270), le <strong>Yarlpana Rajyam</strong> devient un véritable État tamoul autonome.
                        </p>
                        <ul className="list-disc pl-5 space-y-2 text-gray-600">
                            <li><strong>Apogée (XIIIᵉ–XIVᵉ)</strong> : Contrôle du nord et d'une partie de la côte nord-ouest.</li>
                            <li><strong>Culture</strong> : Centre majeur de littérature tamoule et construction de temples (Nallur).</li>
                            <li><strong>Économie</strong> : Royaume maritime actif commerçant avec toute l'Asie du Sud.</li>
                        </ul>
                    </div>
                </div>
            </SectionTransition>

            {/* 4. Colonisation */}
            <SectionTransition delay={0.4}>
                <div className="relative border-l-2 border-gray-200 pl-8 md:pl-12 py-2">
                    <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-300 border-4 border-white" />
                    <h2 className="text-3xl font-bold text-foreground mb-6">Déclin et Période Coloniale</h2>
                    <div className="space-y-6 text-gray-700 leading-relaxed">
                        <ul className="list-disc pl-5 space-y-4 text-gray-600">
                            <li>
                                <strong>1619 (Portugais)</strong> : Chute du royaume de Jaffna et capture du dernier roi Cankili II.
                            </li>
                            <li>
                                <strong>XVIIᵉ–XVIIIᵉ (Néerlandais)</strong> : Domination des zones côtières. Les Tamouls restent des intermédiaires commerciaux clés.
                            </li>
                            <li>
                                <strong>1796–1948 (Britanniques)</strong> : Ceylan devient colonie de la Couronne (1802). L'éducation missionnaire donne aux Tamouls une forte présence dans l'administration.
                            </li>
                        </ul>
                    </div>
                </div>
            </SectionTransition>

            {/* 5. Guerre Civile */}
            <SectionTransition delay={0.5}>
                <div className="relative border-l-2 border-gray-200 pl-8 md:pl-12 py-2">
                    <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-red-500 border-4 border-white shadow-sm" />
                    <h2 className="text-3xl font-bold text-foreground mb-6">Post-indépendance et Conflit</h2>
                    <div className="space-y-6 text-gray-700 leading-relaxed">
                        <p>
                            Dès l'indépendance (1948), les Tamouls deviennent une minorité politique. Le <em>Sinhala Only Act</em> (1956) est perçu comme une discrimination majeure.
                        </p>
                        <div className="space-y-4 mt-4">
                            <div className="flex gap-4 items-start">
                                <span className="font-bold text-gray-900 min-w-[80px]">1970s</span>
                                <p className="text-gray-600">Radicalisation et demande d’un État indépendant "Tamil Eelam".</p>
                            </div>
                            <div className="flex gap-4 items-start">
                                <span className="font-bold text-red-600 min-w-[80px]">1983</span>
                                <p className="text-gray-600">Pogroms "Black July" et début de la guerre civile (État vs LTTE).</p>
                            </div>
                            <div className="flex gap-4 items-start">
                                <span className="font-bold text-gray-900 min-w-[80px]">2009</span>
                                <p className="text-gray-600">Fin de la guerre ouverte, mais persistance des tensions et revendications.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </SectionTransition>

            {/* 6. Synthèse */}
            <SectionTransition delay={0.6}>
                <div className="mt-16 bg-gray-900 text-white p-8 md:p-12 rounded-3xl">
                    <h3 className="text-2xl font-bold mb-6">Synthèse</h3>
                    <p className="text-gray-300 leading-relaxed text-lg">
                        D'une présence antique structurée à un royaume autonome prospère, puis devenue une minorité luttant pour ses droits,
                        l'histoire des Tamouls d'Eelam est celle d'une résilience millénaire. Elle a forgé une identité culturelle et politique unique,
                        marquée par un lien indéfectible à la terre et à la mer.
                    </p>
                </div>
            </SectionTransition>
        </div>
    );
}
