const playlistEmbedUrl =
  'https://open.spotify.com/embed/playlist/68jNyw4DoKG6IUt31o0eJ3?utm_source=generator&theme=0';
const playlistUrl = 'https://open.spotify.com/playlist/68jNyw4DoKG6IUt31o0eJ3?si=1703986d2fba4094';
const collaboratorUrl =
  'https://open.spotify.com/playlist/68jNyw4DoKG6IUt31o0eJ3?si=7zjQytx-QQaBLJoBvXKUjw&utm_source=copy-link&pt=110ea682084e51657fc84f805a8a5431&pi=LcAxj2ExRu6J0';

export default function Playlist() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
        className="rounded-2xl p-4 sm:p-6 lg:p-7"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border-color)',
          boxShadow: '0 18px 40px rgba(71, 47, 31, 0.08)',
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(280px,360px)_1fr] gap-4 lg:gap-6 items-stretch">
          <div
            className="rounded-xl p-4 sm:p-5 lg:p-6 flex flex-col justify-between"
            style={{
              background: 'linear-gradient(160deg, #161616 0%, #222222 100%)',
              border: '1px solid #3A3A3A',
              boxShadow: 'inset 0 1px 0 rgba(255, 255, 255, 0.06)',
            }}
          >
            <div>
              <p className="section-label" style={{ color: '#FFFFFF' }}>Playlist colaborativa</p>
              <p className="mt-2 text-sm sm:text-base leading-relaxed" style={{ color: '#FFFFFF' }}>
                ¿Querés sumar un tema? Entrá con el enlace colaborativo y agregá canciones directo a la lista.
              </p>
            </div>

            <div className="mt-4 flex flex-col gap-3">
              <a
                href={collaboratorUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center text-center text-sm font-semibold px-4 py-2.5 rounded-lg transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 shadow-sm"
                style={{ background: '#2B2B2B', color: '#FFFFFF', border: '1px solid #4A4A4A' }}
              >
                Agregar canciones ↗
              </a>
              <a
                href={playlistUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center text-center text-sm font-medium px-4 py-2.5 rounded-lg transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5"
                style={{ background: '#121212', color: '#F4F4F4', border: '1px solid #3A3A3A' }}
              >
                Abrir playlist en Spotify
              </a>
            </div>
          </div>

          <iframe
            title="Playlist colaborativa de la boda"
            src={playlistEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0, borderRadius: '12px', minHeight: '352px', height: 'clamp(352px, 56vh, 460px)' }}
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </article>
    </div>
  );
}
