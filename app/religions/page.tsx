"use client";

import { useState } from "react";
import { SectionTransition } from "@/components/features/SectionTransition";
import { cn } from "@/lib/utils";
import { Mountain, Trees, CloudRain, Waves, Skull, Flame, Gem, BookOpen, User, Flower, Leaf, Sun } from "lucide-react";

const religions = [
    { id: "animism", title: "Animisme (Sangam)" },
    { id: "hinduism", title: "Hindouisme & Murugan" },
    { id: "buddhism", title: "Bouddhisme & Jaïnisme" },
];

export default function ReligionsPage() {
    const [activeTab, setActiveTab] = useState("animism");

    return (
        <div className="min-h-screen pb-20 pt-24 bg-paper">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionTransition>
                    <div className="text-center mb-16">
                        <span className="text-primary font-bold tracking-wider text-sm uppercase mb-4 block">
                            Héritage Spirituel
                        </span>
                        <h1 className="text-4xl md:text-6xl font-serif text-gray-900 mb-6 font-bold">
                            Spiritualité & Croyances
                        </h1>
                        <p className="text-xl text-gray-600 max-w-2xl mx-auto italic">
                            Des racines animistes aux grands temples dravidiens : l'évolution sacrée d'un peuple.
                        </p>
                    </div>
                </SectionTransition>

                {/* Tabs */}
                <SectionTransition delay={0.1}>
                    <div className="flex flex-wrap justify-center gap-4 mb-16">
                        {religions.map((religion) => (
                            <button
                                key={religion.id}
                                onClick={() => setActiveTab(religion.id)}
                                className={cn(
                                    "px-6 py-3 rounded-full border transition-all duration-300 font-medium text-lg tracking-wide",
                                    activeTab === religion.id
                                        ? "bg-gray-900 text-white border-gray-900 shadow-lg scale-105"
                                        : "bg-white text-gray-600 border-gray-200 hover:border-gray-400 hover:text-gray-900"
                                )}
                            >
                                {religion.title}
                            </button>
                        ))}
                    </div>
                </SectionTransition>

                {/* Content Area */}
                <div key={activeTab} className="min-h-[500px]">
                    {activeTab === "animism" && <AnimismContent />}
                    {activeTab === "hinduism" && <HinduismContent />}
                    {activeTab === "buddhism" && <BuddhismContent />}
                </div>
            </div>
        </div>
    );
}

function AnimismContent() {
    return (
        <div className="space-y-24">
            {/* Introduction */}
            <SectionTransition delay={0.2}>
                <div className="max-w-4xl mx-auto text-center space-y-6">
                    <h2 className="text-3xl font-bold text-primary mb-6">L'Aube des Croyances (Mégalithique & Sangam)</h2>
                    <p className="text-xl text-gray-700 leading-relaxed">
                        Avant l'arrivée des religions dharmiques (vers le IIIe siècle av. J.-C.), la religion tamoule était un animisme dravidien non dogmatique.
                        Sans textes sacrés unifiés ni clergé centralisé, elle se structurait autour des <strong>Tiṇai</strong> (paysages écologiques) et de la vénération des forces naturelles,
                        des héros défunts et de la fertilité.
                    </p>
                </div>
            </SectionTransition>

            {/* Tinai Grid */}
            <SectionTransition delay={0.3}>
                <div className="space-y-8">
                    <div className="text-center">
                        <h3 className="text-2xl font-bold text-gray-900">Les Divinités des 5 Paysages (Tiṇai)</h3>
                        <p className="text-gray-500 mt-2">Une cosmologie où chaque écosystème a son gardien sacré.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Kurinji */}
                        <TinaiCard
                            title="Kurinji"
                            subtitle="Montagnes & Collines"
                            god="Seyyon (Le Rouge)"
                            desc="Dieu de la guerre et de la jeunesse. Célébré par le Veriyāṭṭu (danse de possession)."
                            icon={<Mountain className="w-8 h-8 text-red-500" />}
                            color="bg-red-50 border-red-100"
                        />
                        {/* Mullai */}
                        <TinaiCard
                            title="Mullai"
                            subtitle="Forêts Pastorales"
                            god="Māyon (Le Noir)"
                            desc="Dieu de la fertilité et de l'attente amoureuse. Vénéré avec des offrandes de lait."
                            icon={<Trees className="w-8 h-8 text-green-600" />}
                            color="bg-green-50 border-green-100"
                        />
                        {/* Marutam */}
                        <TinaiCard
                            title="Marutam"
                            subtitle="Plaines Agricoles"
                            god="Ventan (Le Roi)"
                            desc="Équivalent local d'Indra. Maître des pluies, du tonnerre et des moissons."
                            icon={<CloudRain className="w-8 h-8 text-blue-500" />}
                            color="bg-blue-50 border-blue-100"
                        />
                        {/* Neytal */}
                        <TinaiCard
                            title="Neytal"
                            subtitle="Côtes & Mer"
                            god="Varunan"
                            desc="Dieu de la mer. Les pêcheurs lui offraient des dents de requin et des conques."
                            icon={<Waves className="w-8 h-8 text-cyan-600" />}
                            color="bg-cyan-50 border-cyan-100"
                        />
                        {/* Palai */}
                        <TinaiCard
                            title="Pālai"
                            subtitle="Désert & Terres Arides"
                            god="Kotravai"
                            desc="La Mère victorieuse et guerrière. Crainte, elle recevait des sacrifices sanglants."
                            icon={<Skull className="w-8 h-8 text-orange-600" />}
                            color="bg-orange-50 border-orange-100"
                        />
                    </div>
                </div>
            </SectionTransition>

            {/* Rituals & Archeology */}
            <div className="grid md:grid-cols-2 gap-12">
                <SectionTransition delay={0.4}>
                    <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 h-full">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-white rounded-xl shadow-sm"><Flame className="w-6 h-6 text-orange-500" /></div>
                            <h3 className="text-2xl font-bold text-gray-900">Rituels & Pratiques</h3>
                        </div>
                        <ul className="space-y-6">
                            <li className="flex gap-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2.5 shrink-0" />
                                <div>
                                    <strong className="block text-gray-900 font-medium">Veriyāṭṭu (Possession)</strong>
                                    <p className="text-gray-600 text-sm mt-1">
                                        Des prêtresses (*veḷḷāḷi*) entraient en transe guidée par des tambours, incarnant le dieu Murugan (Seyyon) pour prophétiser.
                                    </p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2.5 shrink-0" />
                                <div>
                                    <strong className="block text-gray-900 font-medium">Nāṭukal (Pierres Héroïques)</strong>
                                    <p className="text-gray-600 text-sm mt-1">
                                        Érection de mégalithes pour honorer les guerriers tombés. On y offrait des libations d'alcool et de riz.
                                    </p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2.5 shrink-0" />
                                <div>
                                    <strong className="block text-gray-900 font-medium">Animisme Local</strong>
                                    <p className="text-gray-600 text-sm mt-1">
                                        Vénération des arbres sacrés (Banyan), des rivières et des limites du village, sans temples bâtis formels.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </SectionTransition>

                <SectionTransition delay={0.5}>
                    <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 text-white h-full relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-32 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

                        <div className="flex items-center gap-4 mb-6 relative z-10">
                            <div className="p-3 bg-slate-800 rounded-xl"><Gem className="w-6 h-6 text-purple-400" /></div>
                            <h3 className="text-2xl font-bold text-white">Preuves Archéologiques</h3>
                        </div>
                        <div className="space-y-6 relative z-10 text-slate-300">
                            <p className="leading-relaxed">
                                Les sites mégalithiques comme <strong>Adichanallur</strong> (~905 av. J.-C.) et <strong>Kodumanal</strong>
                                révèlent des urnes funéraires contenant des armes et des offrandes, confirmant la croyance en une vie après la mort axée sur la vaillance.
                            </p>
                            <p className="leading-relaxed">
                                Les graffitis de <strong>Keezhadi</strong> (VIe s. av. J.-C.) montrent une civilisation urbaine alphabétisée mais distincte de la culture védique du Nord, sans traces de rituels du feu (Yajna) à cette époque précoce.
                            </p>
                            <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 mt-4">
                                <p className="text-sm italic text-slate-400">
                                    "Un système religieux dravidien autonome, persistant encore aujourd'hui dans les cultes villageois populaires."
                                    <br /><span className="text-slate-500 not-italic mt-1 block">— Kamil Zvelebil</span>
                                </p>
                            </div>
                        </div>
                    </div>
                </SectionTransition>
            </div>
        </div>
    );
}

function HinduismContent() {
    return (
        <div className="space-y-20">
            {/* Intro */}
            <SectionTransition delay={0.2}>
                <div className="max-w-4xl mx-auto text-center space-y-6">
                    <h2 className="text-3xl font-bold text-primary mb-6">L'Hindouisme en Eelam</h2>
                    <p className="text-xl text-gray-700 leading-relaxed">
                        En Eelam, l'hindouisme n'est pas seulement une religion, c'est le socle de l'identité culturelle.
                        Il se distingue par la ferveur pour <strong>Murugan</strong> et par la présence protectrice des grands temples historiques.
                    </p>
                </div>
            </SectionTransition>

            {/* Murugan & Bhakti Context */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <SectionTransition delay={0.3}>
                    <div className="bg-orange-50 border border-orange-100 p-8 rounded-3xl h-full">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-white rounded-xl shadow-sm"><Flame className="w-6 h-6 text-orange-600" /></div>
                            <h3 className="text-2xl font-bold text-gray-900">La Ferveur de Murugan</h3>
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-6">
                            Dieu tutélaire des Tamouls, Murugan (Seyyon) est vénéré avec une intensité unique en Eelam. C'est le guerrier divin qui brise les obstacles.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex gap-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2.5 shrink-0" />
                                <div>
                                    <strong className="block text-gray-900 font-medium">Kavadi & Abras</strong>
                                    <p className="text-gray-600 text-sm mt-1">
                                        Des rituels de pénitence spectaculaires (Kavadi, marcher sur le feu) qui témoignent d'une dévotion totale, souvent pour remercier d'une guérison ou d'une protection.
                                    </p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 mt-2.5 shrink-0" />
                                <div>
                                    <strong className="block text-gray-900 font-medium">Pada Yatra</strong>
                                    <p className="text-gray-600 text-sm mt-1">
                                        Le grand pèlerinage à pied de Jaffna jusqu'à Kathirgamam (Sud), traversant la jungle pendant 45 jours. Une tradition unificatrice.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </SectionTransition>

                {/* Bhakti Context */}
                <SectionTransition delay={0.4}>
                    <div className="space-y-6">
                        <h3 className="text-2xl font-serif font-bold text-gray-900">Une Terre de Bhakti</h3>
                        <p className="text-gray-600 leading-relaxed text-lg">
                            Les grands saints poètes du mouvement Bhakti (VIe-IXe s.), tels que <strong>Sambandar</strong> et <strong>Sundarar</strong>, ont traversé le détroit de Palk pour chanter les louanges des temples d'Eelam.
                        </p>
                        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm italic text-gray-500">
                            "Ô Seigneur de Koneswaram, toi qui résides sur le rocher entouré par l'océan rugissant..."
                            <br /><span className="text-xs uppercase tracking-wider font-bold not-italic mt-2 block text-primary">— Sambandar (Tevaram)</span>
                        </div>
                    </div>
                </SectionTransition>
            </div>

            {/* Major Temples Grid */}
            <SectionTransition delay={0.5}>
                <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 md:p-12">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-200 text-slate-700 text-xs font-bold uppercase tracking-wider mb-4">
                            Architecture Sacrée
                        </div>
                        <h3 className="text-3xl font-serif font-bold text-slate-900">Les Grands Temples d'Eelam</h3>
                        <p className="text-slate-600 mt-4 max-w-2xl mx-auto">
                            Des sanctuaires millénaires, gardiens de la foi et de l'histoire du peuple tamoul.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Stars */}
                        <TempleCard
                            name="Nallur Kandaswamy"
                            location="Jaffna"
                            desc="Le 'Roi des Temples'. Capitale spirituelle du peuple tamoul, célèbre pour sa rigueur rituelle et son festival grandiose."
                            highlight
                        />
                        <TempleCard
                            name="Kathirgamam"
                            location="Sud (Moneragala)"
                            desc="Le sanctuaire mystique de la jungle, vénéré par Tamouls (Murugan) et Cinghalais, lieu de syncrétisme puissant."
                            highlight
                        />
                        {/* Pancha Ishwarams */}
                        <TempleCard
                            name="Thirukoneswaram"
                            location="Trincomalee (Est)"
                            desc="Le 'Kailash du Sud', un des Pancha Ishwarams, perché sur un rocher sacré surplombant l'océan."
                        />
                        <TempleCard
                            name="Thiruketheeswaram"
                            location="Mannar (Nord-Ouest)"
                            desc="Ancien port de Mantai. Un Pancha Ishwaram majeur lié aux échanges maritimes antiques."
                        />
                        <TempleCard
                            name="Naguleswaram"
                            location="Keerimalai (Nord)"
                            desc="Connu pour ses sources sacrées (Keerimalai) où les pèlerins viennent dissoudre les cendres des défunts."
                        />
                        <TempleCard
                            name="Munneswaram"
                            location="Chilaw (Ouest)"
                            desc="Lieu mythique où Rama aurait prié Shiva après sa victoire. Un complexe de 5 temples."
                        />
                        <TempleCard
                            name="Thondeswaram"
                            location="Dondra (Sud)"
                            desc="Le gardien du Sud. Jadis une merveille architecturale visible de la mer, détruit par les Portugais."
                            isLost
                        />
                    </div>
                </div>
            </SectionTransition>
        </div>
    );
}

function BuddhismContent() {
    return (
        <div className="space-y-20">
            {/* Intro */}
            <SectionTransition delay={0.2}>
                <div className="max-w-4xl mx-auto text-center space-y-6">
                    <h2 className="text-3xl font-bold text-primary mb-6">Le Bouddhisme Tamoul</h2>
                    <p className="text-xl text-gray-700 leading-relaxed">
                        Une tradition intellectuelle et sociale florissante entre le IIe et le Xe siècle.
                        Le bouddhisme tamoul n'était pas séparé de la vie quotidienne mais intégré via l'éducation, la médecine et la logique.
                    </p>
                </div>
            </SectionTransition>

            {/* Daily Life & Society */}
            <div className="grid md:grid-cols-2 gap-12">
                <SectionTransition delay={0.3}>
                    <div className="bg-yellow-50 border border-yellow-100 p-8 rounded-3xl h-full">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-white rounded-xl shadow-sm"><BookOpen className="w-6 h-6 text-yellow-600" /></div>
                            <h3 className="text-2xl font-bold text-gray-900">Palli & Arogyasala</h3>
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-6">
                            Le bouddhisme a transformé la société tamoule par ses institutions.
                        </p>
                        <ul className="space-y-4">
                            <li className="flex gap-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-2.5 shrink-0" />
                                <div>
                                    <strong className="block text-gray-900 font-medium">Le 'Palli' (École)</strong>
                                    <p className="text-gray-600 text-sm mt-1">
                                        Les monastères bouddhistes servaient d'écoles primaires. Le mot tamoul pour école aujourd'hui, <em>Palli-koodam</em>, vient directement de cet héritage.
                                    </p>
                                </div>
                            </li>
                            <li className="flex gap-4">
                                <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-2.5 shrink-0" />
                                <div>
                                    <strong className="block text-gray-900 font-medium">Médecine (Arogyasala)</strong>
                                    <p className="text-gray-600 text-sm mt-1">
                                        Les moines étaient souvent médecins. Ils ont établi des dispensaires publics et popularisé l'Ayurveda et la médecine Siddha rationalisée.
                                    </p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </SectionTransition>

                <SectionTransition delay={0.4}>
                    <div className="bg-white border border-gray-200 p-8 rounded-3xl h-full shadow-sm">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 bg-gray-100 rounded-xl"><Gem className="w-6 h-6 text-gray-900" /></div>
                            <h3 className="text-2xl font-bold text-gray-900">Branches & Savoir</h3>
                        </div>
                        <p className="text-gray-700 leading-relaxed mb-4">
                            Les Tamouls ont excellé dans la logique et la philosophie bouddhiste.
                        </p>
                        <ul className="space-y-4 divide-y divide-gray-100">
                            <li className="pt-2">
                                <strong className="block text-gray-900 text-sm font-bold uppercase tracking-wide mb-1">Theravada</strong>
                                <p className="text-gray-600">Dominant au début (Kaveripattinam). <em>Manimekalai</em> expose la doctrine de l'impermanence et la logique causale.</p>
                            </li>
                            <li className="pt-4">
                                <strong className="block text-gray-900 text-sm font-bold uppercase tracking-wide mb-1">Mahayana</strong>
                                <p className="text-gray-600">Influence plus tardive (via Kanchipuram). Bodhidharma (patriarche du Zen) et Dignaga (logicien) étaient des moines tamouls/pallavas influents.</p>
                            </li>
                        </ul>
                    </div>
                </SectionTransition>
            </div>

            {/* Syncretism */}
            <SectionTransition delay={0.5}>
                <div className="bg-slate-50 border border-slate-100 p-8 rounded-3xl text-center">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">L'Héritage Syncrétique</h3>
                    <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
                        Le bouddhisme n'a pas disparu, il s'est fondu. La déité <strong>Avalokitesvara</strong> (le Bodhisattva de la compassion) a été absorbée dans le culte populaire sous le nom de <strong>Natha Devar</strong>, souvent vénéré dans les temples de Shiva comme un sage ou un avatar.
                    </p>
                    <div className="mt-6 inline-block bg-white px-4 py-2 rounded-lg border border-slate-200 text-sm text-slate-500 font-medium">
                        Virinchipuram Temple • Natha Devales (Sri Lanka)
                    </div>
                </div>
            </SectionTransition>
        </div>
    );
}

function TinaiCard({ title, subtitle, god, desc, icon, color }: any) {
    return (
        <div className={cn("p-6 rounded-2xl border transition-all hover:shadow-md", color)}>
            <div className="flex justify-between items-start mb-4">
                <div>
                    <h4 className="text-xl font-bold text-gray-900">{title}</h4>
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500">{subtitle}</span>
                </div>
                <div className="p-2 bg-white rounded-full shadow-sm">
                    {icon}
                </div>
            </div>
            <div className="space-y-2">
                <p className="text-sm font-semibold text-gray-800">Dieu : {god}</p>
                <p className="text-sm text-gray-600 leading-snug">{desc}</p>
            </div>
        </div>
    );
}

function TempleCard({ name, location, desc, isLost, highlight }: any) {
    return (
        <div className={cn(
            "p-6 rounded-2xl border transition-all hover:shadow-md",
            isLost ? "border-red-100 bg-red-50/30" : "bg-white border-slate-100",
            highlight ? "ring-2 ring-primary/20 bg-primary/5 border-primary/20" : ""
        )}>
            <div className="mb-4">
                <div className="flex justify-between items-start">
                    <h4 className={cn("text-lg font-bold", isLost ? "text-slate-700 line-through decoration-red-400" : "text-slate-900")}>{name}</h4>
                    {highlight && <Flame className="w-4 h-4 text-primary fill-primary" />}
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">{location}</span>
                {isLost && <span className="ml-2 text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded font-bold">DISPARU</span>}
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">{desc}</p>
        </div>
    );
}
