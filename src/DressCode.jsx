const subsections = [
  {
    id: 'summer-chic',
    title: 'Dress Code: Summer Chic',
    text: 'Vestite con un estilo fresco, elegante y cómodo para un día de verano. Elegí los colores y estampados que más te gusten, con telas livianas y calzado cómodo para celebrar al aire libre. Tené en cuenta que es una pool party, así que ¡no olvides traer tu malla!',
    ideas: [
      {
        src: '/photos/vestidos.jpg',
        label: 'Vestidos, enteritos y conjuntos',
        href: 'https://pin.it/4frI81A6P',
      },
      {
        src: '/photos/de_traje.jpg',
        label: 'De traje',
        href: 'https://pin.it/7IAuqkof3',
      },
      {
        src: '/photos/accesorios.jpg',
        label: 'Accesorios y calzado',
        href: 'https://pin.it/8gsNbmjKo',
      },
    ],
  },
];

function InspirationCard({ src, label, href, delay }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`Abrir Pinterest board ${label}`}
      className="dress-fade-in group block rounded-xl p-3 sm:p-4 border shadow-md transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
      style={{
        background: 'var(--surface)',
        borderColor: 'var(--border-color)',
        animationDelay: `${delay}ms`,
      }}
    >
      <div className="relative rounded-md overflow-hidden border" style={{ borderColor: 'var(--border-color)' }}>
        <img
          src={src}
          alt={label}
          className="w-full aspect-4/5 object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        {/* Insignia de Pinterest: siempre visible para que en el celular se entienda que la tarjeta se puede tocar */}
        <span
          aria-hidden="true"
          className="absolute top-2 right-2 inline-flex items-center justify-center w-8 h-8 rounded-full shadow-md transition-transform duration-300 group-hover:scale-110"
          style={{ background: '#E60023', border: '2px solid rgba(255, 255, 255, 0.9)' }}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" fill="#FFFFFF">
            <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12.017 24c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" />
          </svg>
        </span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-3">
        <p className="wedding-heading text-lg" style={{ color: 'var(--brown)' }}>{label}</p>
        {/* Flecha de enlace externo */}
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="20"
          height="20"
          fill="none"
          stroke="var(--sage)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        >
          <path d="M7 17L17 7" />
          <path d="M8 7h9v9" />
        </svg>
      </div>
    </a>
  );
}

export default function DressCode() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <p className="section-label mb-2">Guía de estilo</p>
      <h2 className="wedding-title text-4xl sm:text-5xl lg:text-6xl mb-4" style={{ color: 'var(--brown)' }}>
        Dress code
      </h2>
      <p className="max-w-3xl mx-auto mb-12" style={{ color: 'var(--muted)' }}>
        ¿No sabés qué ponerte? Te dejamos algunas ideas para inspirarte y armar un look cómodo, fresco y en sintonía con la celebración.
      </p>

      <div className="space-y-14 text-left">
        {subsections.map((section, sectionIndex) => (
          <section
            key={section.id}
            className="rounded-2xl p-5 sm:p-7 lg:p-9 border"
            style={{
              background: 'linear-gradient(160deg, var(--surface) 0%, var(--surface-soft) 100%)',
              borderColor: 'var(--border-color)',
            }}
          >
            <h3 className="wedding-heading text-2xl sm:text-3xl mb-3" style={{ color: 'var(--brown)' }}>
              {section.title}
            </h3>
            <p className="text-base sm:text-lg leading-relaxed mb-6" style={{ color: 'var(--brown-mid)' }}>
              {section.text}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7">
              {section.ideas.map((idea, ideaIndex) => (
                <InspirationCard
                  key={`${section.id}-${ideaIndex}`}
                  src={idea.src}
                  label={idea.label}
                  href={idea.href}
                  delay={120 + sectionIndex * 140 + ideaIndex * 90}
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
