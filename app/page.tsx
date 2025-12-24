import Image from "next/image";
import { MoveRight, Landmark, Sprout, Sparkles, Flame } from "lucide-react";
import Link from "next/link";
import { SectionTransition } from "@/components/features/SectionTransition";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full min-h-[85vh] flex flex-col items-center justify-center px-4 md:px-0 bg-white overflow-hidden">
        {/* Subtle Background Gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-50 via-white to-white opacity-60 pointer-events-none" />

        <div className="max-w-4xl text-center space-y-8 z-10">
          <SectionTransition>
            <span className="inline-block py-1 px-3 rounded-full bg-gray-100 text-xs font-semibold uppercase tracking-wide text-gray-800 mb-6">
              Histoire & Mémoire
            </span>
            <h1 className="text-5xl md:text-8xl font-black text-foreground tracking-tighter leading-[0.9]">
              L'Histoire des <br />
              <span className="text-primary">Tamouls d'Eelam</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto leading-relaxed mt-6">
              Une exploration interactive de l'héritage, de la spiritualité et des événements qui ont façonné une nation.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <Link
                href="/ancient-history"
                className="group flex items-center justify-center gap-2 bg-foreground text-white px-8 py-4 rounded-full font-medium hover:bg-black transition-all"
              >
                Découvrir l'Histoire
                <MoveRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </SectionTransition>
        </div>
      </section>

      {/* Modern Grid Introduction */}
      <section className="w-full max-w-7xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-16 items-center">
        <SectionTransition>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Une identité marquée par le temps.</h2>
          <p className="text-gray-600 text-lg leading-relaxed">
            Au-delà des frontières et des conflits, découvrez la richesse d'une culture millénaire.
            Des temples de l'antiquité aux luttes contemporaines, chaque époque raconte une histoire de résilience.
          </p>
        </SectionTransition>
        <SectionTransition delay={0.1}>
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square bg-gray-50 hover:bg-gray-100 transition-colors rounded-2xl flex items-center justify-center text-4xl border border-gray-100">
              <Landmark className="w-10 h-10 text-gray-700" strokeWidth={1.5} />
            </div>
            <div className="aspect-square bg-primary/5 hover:bg-primary/10 transition-colors rounded-2xl flex items-center justify-center text-4xl border border-primary/10">
              <Sprout className="w-10 h-10 text-primary" strokeWidth={1.5} />
            </div>
            <div className="aspect-square bg-gray-900 text-white rounded-2xl flex items-center justify-center text-4xl shadow-xl">
              <Sparkles className="w-10 h-10 text-yellow-500" strokeWidth={1.5} />
            </div>
            <div className="aspect-square bg-gray-50 hover:bg-gray-100 transition-colors rounded-2xl flex items-center justify-center text-4xl border border-gray-100">
              <Flame className="w-10 h-10 text-orange-500" strokeWidth={1.5} />
            </div>
          </div>
        </SectionTransition>
      </section>
    </div>
  );
}
