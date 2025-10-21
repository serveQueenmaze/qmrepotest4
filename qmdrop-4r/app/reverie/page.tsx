/*
 * Chamber of Reverie Page – Queen Maze
 *
 * This page serves as a placeholder for the forthcoming interactive gallery.
 * It maintains the Noir Opulence aesthetic with the same rich background
 * treatment and header/footer layout, but does not yet include any images.
 */

export const metadata = {
  title: 'Chamber of Reverie — Queen Maze',
  description: 'Chamber of Reverie · Queen Maze',
};

export default function ReveriePage() {
  return (
    <main className="min-h-screen bg-black text-zinc-100">
      {/* Header: mirror the navigation from the homepage. Without client-side
         scroll detection, the header is always semi-transparent for
         simplicity. */}
      <header className="fixed inset-x-0 top-0 z-50 backdrop-blur bg-black/70">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-5 py-4">
          <div className="font-display text-xl md:text-2xl" style={{ color: 'var(--gold)' }}>
            Queen Maze
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a href="/" className="hover:text-[var(--gold)]">Home</a>
            <a href="/structure" className="hover:text-[var(--gold)]">Structure</a>
            <a href="#house" className="hover:text-[var(--gold)]">Empire</a>
            <a href="/reverie" className="hover:text-[var(--gold)]">Reverie</a>
            <a href="/contact" className="hover:text-[var(--gold)]">Kneel</a>
          </nav>
        </div>
      </header>

      {/* Hero / Introduction */}
      <section className="relative py-24 px-6 pt-28">
        {/* Background layers replicate the signature leather texture and candle glow */}
        <div aria-hidden className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0"
            style={{
              background:
                `radial-gradient(900px 600px at -10% 50%, rgba(199,168,105,0.18), transparent 55%),` +
                `radial-gradient(700px 480px at 50% -15%, rgba(65,22,27,0.12), transparent 70%),` +
                `linear-gradient(180deg, #0B0B0C 0%, #000 100%)`,
            }}
          />
          <div
            className="absolute inset-0 mix-blend-overlay opacity-20"
            style={{
              backgroundImage:
                'url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27><rect width=%2716%27 height=%2716%27 fill=%27%23000000%27/><circle cx=%228%27 cy=%228%27 r=%271%27 fill=%27%23121212%27/></svg>")',
              backgroundSize: '16px 16px',
            }}
          />
        </div>
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <h1 className="font-display text-3xl md:text-4xl" style={{ color: 'var(--gold)' }}>
            Chamber of Reverie
          </h1>
          <p className="text-lg text-zinc-200">
            A curated gallery of Queen Maze's world — coming soon.
          </p>
        </div>
      </section>

      {/* Placeholder content – this section will be replaced with an interactive gallery */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-zinc-400 text-lg">
            This space will soon transform into an immersive gallery where you can explore
            the visual facets of Queen Maze’s realm. Stay tuned.
          </p>
        </div>
      </section>

      {/* Footer: consistent with other pages */}
      <footer className="py-10 px-6 border-t border-zinc-900 text-center">
        <div className="max-w-5xl mx-auto space-y-1">
          <div className="text-sm" style={{ color: 'var(--gold)' }}>
            © 2025 Queen Maze 👑 · All Rights Reserved.
          </div>
          <div className="text-xs" style={{ color: 'var(--micro)' }}>
            A forward-facing brand exploring refined power dynamics and facilitating elite sensory
            experiences for discerning gentlemen.
          </div>
        </div>
      </footer>
    </main>
  );
}