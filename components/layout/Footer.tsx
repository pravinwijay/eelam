export function Footer() {
    return (
        <footer className="bg-primary/5 border-t border-secondary/20 py-12 mt-auto">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <h3 className="font-serif text-primary text-xl mb-4 tracking-wide">HISTOIRE DES TAMOULS D'EELAM</h3>
                <p className="text-sm text-foreground/60 max-w-md mx-auto mb-6">
                    Un projet numérique dédié à la préservation de la mémoire, de la culture et de l'histoire du peuple tamoul.
                </p>
                <div className="w-12 h-1 bg-secondary/30 mx-auto mb-6"></div>
                <p className="text-xs text-foreground/40 font-mono">
                    &copy; {new Date().getFullYear()} Tous droits réservés.
                </p>
            </div>
        </footer>
    );
}
