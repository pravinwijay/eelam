import { SectionTransition } from "@/components/features/SectionTransition";

export function GenocideTimeline() {
    return (
        <div className="space-y-20">
            <SectionTransition>
                <div className="bg-red-50 border border-red-100 p-6 md:p-8 rounded-2xl mb-12">
                    <p className="text-gray-700 leading-relaxed mb-4">
                        La guerre civile sri-lankaise (1983-2009) opposa l'État majoritairement cinghalais aux Tigres tamouls (LTTE), causant environ 100 000 morts.
                    </p>
                    <p className="text-sm text-gray-500 italic">
                        Les allégations de "génocide tamoul" portent surtout sur les pogroms et la phase finale (Mullivaikkal 2009). Ce terme reste controversé : reconnu par des groupes tamouls et certains rapports onusiens comme plausible, mais nié par le gouvernement sri-lankais qui la qualifie de guerre contre le terrorisme.
                    </p>
                </div>
            </SectionTransition>

            {/* Phase 1 */}
            <SectionTransition delay={0.1}>
                <div className="relative border-l-2 border-red-200 pl-8 md:pl-12 py-2">
                    <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-sm" />
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Phase 1 : Origines et Black July (1983-1987)</h2>
                    <ul className="space-y-4 text-gray-700">
                        <li className="pl-4 border-l-2 border-gray-100">
                            <strong>23 juillet 1983</strong> : Embuscade du LTTE à Jaffna (13 soldats tués), déclencheur des émeutes.
                        </li>
                        <li className="pl-4 border-l-2 border-gray-100">
                            <strong>Black July (Juillet 1983)</strong> : Pogroms anti-tamouls majeurs. 3 000 à 4 000 morts, 150 000 déplacés. Quartiers rasés avec facilitation présumée de l'État.
                        </li>
                        <li className="pl-4 border-l-2 border-gray-100">
                            <strong>1983-1987</strong> : 1re Guerre de l'Eelam. Massacres mutuels (ex: Meegammana, 62 civils tamouls tués).
                        </li>
                    </ul>
                </div>
            </SectionTransition>

            {/* Phase 2 */}
            <SectionTransition delay={0.2}>
                <div className="relative border-l-2 border-red-200 pl-8 md:pl-12 py-2">
                    <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-400 border-4 border-white" />
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Phase 2 : Intervention indienne (1987-1990)</h2>
                    <ul className="space-y-4 text-gray-700">
                        <li className="pl-4 border-l-2 border-gray-100">
                            <strong>1987</strong> : Accord Indo-Sri-Lankais. Déploiement de l'IPKF (Force indienne de maintien de la paix). Le LTTE refuse le désarmement.
                        </li>
                        <li className="pl-4 border-l-2 border-gray-100">
                            <strong>Nov 1987</strong> : Combats violents. L'IPKF est accusée  d'exactions à Jaffna.
                        </li>
                        <li className="pl-4 border-l-2 border-gray-100">
                            <strong>1990</strong> : Retrait indien. Le LTTE expulse les musulmans du Nord (75 000 déplacés).
                        </li>
                    </ul>
                </div>
            </SectionTransition>

            {/* Phase 3 */}
            <SectionTransition delay={0.3}>
                <div className="relative border-l-2 border-red-200 pl-8 md:pl-12 py-2">
                    <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-gray-400 border-4 border-white" />
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Phase 3 : Intensification (1990-2002)</h2>
                    <ul className="space-y-4 text-gray-700">
                        <li className="pl-4 border-l-2 border-gray-100">
                            <strong>1990-1995</strong> : 2e Guerre de l'Eelam. Massacres de civils des deux côtés (ex: Sathurukondan, Palliyagodella).
                        </li>
                        <li className="pl-4 border-l-2 border-gray-100">
                            <strong>1995-2002</strong> : L'armée reprend Jaffna. Famines artificielles et bombardements. 800 000 déplacés.
                        </li>
                        <li className="pl-4 border-l-2 border-gray-100">
                            <strong>2004</strong> : Tsunami (35 000 morts). Brève coopération gouvernement/LTTE avant la reprise.
                        </li>
                    </ul>
                </div>
            </SectionTransition>

            {/* Phase 4 */}
            <SectionTransition delay={0.4}>
                <div className="relative border-l-2 border-red-200 pl-8 md:pl-12 py-2">
                    <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-red-600 border-4 border-white shadow-sm" />
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Phase 4 : Mullivaikkal et Fin (2006-2009)</h2>
                    <ul className="space-y-4 text-gray-700">
                        <li className="pl-4 border-l-2 border-gray-100">
                            <strong>2009</strong> : L'armée capture Kilinochchi. 300 000 civils piégés dans les "No Fire Zones" (NFZ).
                        </li>
                        <li className="pl-4 border-l-2 border-gray-100">
                            <strong>Fév-Mai 2009 (Mullivaikkal)</strong> : Bombardements intensifs des zones civiles et hôpitaux. Estimations ONU : 40 000 à 70 000 civils tués.
                        </li>
                        <li className="pl-4 border-l-2 border-gray-100">
                            <strong>18 Mai 2009</strong> : Reddition et exécution des leaders du LTTE. Fin officielle de la guerre.
                        </li>
                    </ul>
                </div>
            </SectionTransition>

            {/* Post-2009 */}
            <SectionTransition delay={0.5}>
                <div className="mt-12 bg-gray-50 border border-gray-200 p-8 rounded-2xl">
                    <h3 className="text-xl font-bold mb-4">Post-2009 : Une plaie ouverte</h3>
                    <p className="text-gray-600 leading-relaxed">
                        Les rapports de l'ONU (2010, 2015) évoquent des crimes de guerre et des "raisons raisonnables" de croire à un génocide lors de la phase finale.
                        La question des disparus et de la justice transitionnelle reste au cœur des revendications de la diaspora et des survivants.
                    </p>
                </div>
            </SectionTransition>
        </div>
    );
}
