const playlistEmbedUrl =
  'https://open.spotify.com/embed/playlist/1kRZXUJ5YLZ1D1fwJGfdYQ?utm_source=generator';

export default function Playlist() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <p className="section-label mb-2">De Mala Fama a Britney</p>
        <h2 className="wedding-title text-4xl sm:text-5xl" style={{ color: 'var(--brown)' }}>
          La playlist de la Troloboda
        </h2>
        <p className="mt-3" style={{ color: 'var(--muted)' }}>
          Sumá los temones que no pueden faltar el día de la fiesta!
        </p>
      </div>

      <article
        className="rounded-2xl p-5 sm:p-7"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border-color)',
          boxShadow: '0 18px 40px rgba(71, 47, 31, 0.08)',
        }}
      >
        <div className="flex flex-col gap-5 sm:gap-6">
          <iframe
            title="Playlist colaborativa de la boda"
            src={playlistEmbedUrl}
            width="100%"
            height="352"
            style={{ border: 0, borderRadius: '16px' }}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </article>
    </div>
  );
}
