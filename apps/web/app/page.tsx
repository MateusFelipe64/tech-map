import Link from 'next/link';
import { LandingCTA } from '../components/LandingCTA';

const PAIN_POINTS = [
  {
    icon: '📬',
    text: 'Aplicou para 30 vagas e não ouviu mais nada — a maioria era sênior disfarçada.',
  },
  {
    icon: '🔀',
    text: 'Plataformas misturam estágio com sênior sem separar. Você perde tempo filtrando manualmente.',
  },
  {
    icon: '📄',
    text: 'Descrições vagas ou em inglês que deixam dúvida: é para mim ou não é?',
  },
];

const SOLUTIONS = [
  {
    icon: '🔗',
    title: 'API aberta',
    description:
      'Vagas direto dos repositórios da comunidade brasileira de devs — dados reais, sem cadastro.',
  },
  {
    icon: '🤖',
    title: 'IA classifica',
    description:
      'Cada vaga recebe um nível automático (Júnior, Pleno, Sênior…) via heurística e IA, sem você precisar ler tudo.',
  },
  {
    icon: '🎯',
    title: 'Filtros precisos',
    description:
      'Combine nível + stack + modalidade e veja só o que faz sentido para você em segundos.',
  },
];

const HOW_IT_WORKS = [
  { step: 1, title: 'Abrimos as vagas', description: 'Buscamos issues abertas dos repositórios frontendbr/vagas e backend-br/vagas.' },
  { step: 2, title: 'Classificamos o nível', description: 'Heurística analisa título e labels; IA refina os casos ambíguos.' },
  { step: 3, title: 'Você filtra', description: 'Escolha seu nível, stack favorita e modalidade de trabalho.' },
  { step: 4, title: 'Candidate-se', description: 'Clique em "Ver no GitHub" e acesse a vaga original com todos os detalhes.' },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-base)] text-[var(--text-primary)]">
      {/* Topbar */}
      <nav className="border-b border-[var(--border-subtle)] px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <span className="font-bold text-lg tracking-tight">
          Tech<span className="text-[var(--accent-primary)]">Map</span>
        </span>
        <Link
          href="/painel"
          className="px-4 py-2 bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-white text-sm font-semibold rounded-xl transition-colors duration-150 focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] focus-visible:outline-offset-2"
        >
          Abrir painel
        </Link>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)] mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-success)] inline-block" />
          Vagas da comunidade brasileira de devs — 15.000+ estrelas no repositório de origem
        </div>
        <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
          Vagas reais,{' '}
          <span className="text-[var(--accent-primary)]">do seu nível</span>,
          <br />
          atualizadas sozinhas.
        </h1>
        <p className="text-lg text-[var(--text-secondary)] leading-relaxed mb-10 max-w-2xl mx-auto">
          Chega de perder tempo com vagas sênior escondidas entre as júnior. O TechMap classifica
          cada oportunidade automaticamente para você focar no que realmente importa.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <LandingCTA />
          <a
            href="#como-funciona"
            className="px-6 py-3 bg-[var(--bg-elevated)] hover:bg-[var(--bg-hover)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] text-base font-semibold rounded-xl transition-colors duration-150 focus:outline-none focus-visible:outline-2 focus-visible:outline-[var(--accent-primary)] focus-visible:outline-offset-2"
          >
            Como funciona
          </a>
        </div>
      </section>

      {/* Pain */}
      <section className="max-w-4xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-center mb-10">
          Você já passou por isso?
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {PAIN_POINTS.map((point) => (
            <div
              key={point.icon}
              className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-xl p-5"
            >
              <span className="text-2xl mb-3 block" role="img" aria-hidden="true">
                {point.icon}
              </span>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{point.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Solution */}
      <section className="bg-[var(--bg-elevated)] border-y border-[var(--border-subtle)] py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-bold text-center mb-10">A solução em 3 partes</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {SOLUTIONS.map((s) => (
              <div key={s.title} className="text-center">
                <span className="text-3xl mb-4 block" role="img" aria-hidden="true">
                  {s.icon}
                </span>
                <h3 className="font-semibold mb-2">{s.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="como-funciona" className="max-w-3xl mx-auto px-6 py-20">
        <h2 className="text-2xl font-bold text-center mb-12">Como funciona</h2>
        <ol className="space-y-8">
          {HOW_IT_WORKS.map((item) => (
            <li key={item.step} className="flex gap-5">
              <span className="flex-none w-9 h-9 rounded-full bg-[var(--accent-primary)] text-white flex items-center justify-center font-bold text-sm">
                {item.step}
              </span>
              <div>
                <h3 className="font-semibold mb-1">{item.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Proof */}
      <section className="bg-[var(--bg-elevated)] border-y border-[var(--border-subtle)] py-16">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <p className="text-lg font-semibold mb-3">Fonte: a própria comunidade</p>
          <p className="text-[var(--text-secondary)] leading-relaxed">
            As vagas vêm diretamente dos repositórios{' '}
            <a
              href="https://github.com/frontendbr/vagas"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent-primary)] hover:underline"
            >
              frontendbr/vagas
            </a>{' '}
            e{' '}
            <a
              href="https://github.com/backend-br/vagas"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--accent-primary)] hover:underline"
            >
              backend-br/vagas
            </a>
            , mantidos pela comunidade brasileira de desenvolvimento com mais de 15.000 estrelas
            combinadas. Nenhuma vaga é inventada ou patrocinada.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <h2 className="text-3xl font-bold mb-4">Pronto para achar a vaga certa?</h2>
        <p className="text-[var(--text-secondary)] mb-8 leading-relaxed">
          Sem cadastro. Sem anúncio. Só vagas reais e filtros que funcionam.
        </p>
        <LandingCTA size="lg" />
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-subtle)] py-8 px-6">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[var(--text-muted)]">
          <span>
            Tech<span className="text-[var(--accent-primary)]">Map</span> — feito para a comunidade
            dev brasileira
          </span>
          <div className="flex gap-4">
            <a
              href="https://github.com/frontendbr/vagas"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-secondary)] transition-colors"
            >
              frontendbr/vagas
            </a>
            <a
              href="https://github.com/backend-br/vagas"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--text-secondary)] transition-colors"
            >
              backend-br/vagas
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
