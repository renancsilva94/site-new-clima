'use client'
import React from 'react';
import Link from 'next/link';
import { createPortal } from 'react-dom';
import { ShieldCheck, X, MessageSquare, Phone, CheckCircle2, FileCheck2, ArrowRight, ZoomIn, AlertTriangle, ChevronDown, Clock, User, Tag } from 'lucide-react';

const WA = (msg: string) => `https://wa.me/5511963462516?text=${encodeURIComponent(msg)}`;
const CERT_IMG = '/certificado-elgin-new-clima.webp';
const CERT_THUMB = '/certificado-elgin-new-clima-thumb.webp';
const CERT_ALT = 'Certificado de credenciamento Elgin: New Clima (CNPJ 31.925.573/0001-50) como Assistência Técnica Autorizada para a linha de climatização';

/* ---------- Janela (modal) do certificado ---------- */
function CertificadoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Certificado de credenciamento Elgin"
      className="fixed inset-0 z-[100] bg-slate-900/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-6"
      onClick={onClose}
    >
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-full overflow-auto" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          aria-label="Fechar certificado"
          className="absolute top-3 right-3 w-10 h-10 rounded-full bg-slate-900/70 text-white flex items-center justify-center hover:bg-slate-900 transition-colors"
        >
          <X size={20} />
        </button>
        <img src={CERT_IMG} alt={CERT_ALT} width={1600} height={1131} className="w-full h-auto rounded-t-2xl" />
        <p className="px-5 py-4 text-sm text-slate-500 border-t border-slate-100">
          Certificado emitido pela Elgin em 07/12/2026 para a New Clima Ar Condicionado (CNPJ 31.925.573/0001-50) como prestadora de serviços de
          Assistência Técnica Autorizada para a linha de climatização.
        </p>
      </div>
    </div>,
    document.body
  );
}

/* ---------- Cartão com miniatura (para páginas) ---------- */
export function CertificadoElginCard({ className = '' }: { className?: string }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className={`group block w-full text-left bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden hover:shadow-xl hover:-translate-y-0.5 transition-all ${className}`}
        aria-label="Ver certificado de credenciamento Elgin"
      >
        <div className="relative">
          <img src={CERT_THUMB} alt={CERT_ALT} width={480} height={339} loading="lazy" className="w-full h-auto" />
          <span className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors flex items-center justify-center">
            <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/95 text-primary font-bold text-sm px-4 py-2 rounded-full flex items-center gap-2 shadow">
              <ZoomIn size={16} /> Ampliar
            </span>
          </span>
        </div>
        <div className="px-4 py-3 flex items-center gap-2 text-sm font-bold text-primary border-t border-slate-100">
          <ShieldCheck size={18} className="text-success shrink-0" />
          Assistência Técnica Autorizada Elgin — clique para ver o certificado
        </div>
      </button>
      <CertificadoModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}

/* ---------- Selo compacto (para home e outras páginas) ---------- */
export function SeloElgin({ dark = false }: { dark?: boolean }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <span className={`inline-flex flex-wrap items-center gap-x-2 gap-y-1 text-sm ${dark ? 'text-blue-100/80' : 'text-slate-600'}`}>
        <ShieldCheck size={16} className="text-success shrink-0" />
        <Link href="/instalacao-ar-condicionado-elgin-sao-paulo" className={`font-bold hover:underline ${dark ? 'text-white' : 'text-primary'}`}>
          Assistência Técnica Autorizada Elgin
        </Link>
        <button onClick={() => setOpen(true)} className={`underline underline-offset-2 ${dark ? 'text-blue-100/70 hover:text-white' : 'text-primary-light'}`}>
          ver certificado
        </button>
      </span>
      <CertificadoModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}

/* ---------- FAQ ---------- */
function Faq({ items }: { items: [string, string][] }) {
  const [openIdx, setOpenIdx] = React.useState<number | null>(0);
  return (
    <div className="space-y-4">
      {items.map(([q, a], i) => (
        <div key={i} className="border border-slate-200 rounded-2xl overflow-hidden">
          <button onClick={() => setOpenIdx(openIdx === i ? null : i)} className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-slate-50 transition-colors">
            <h3 className="font-bold text-primary text-base">{q}</h3>
            <ChevronDown size={18} className={`text-slate-400 transition-transform shrink-0 ml-4 ${openIdx === i ? 'rotate-180' : ''}`} />
          </button>
          <div className={`overflow-hidden transition-all duration-300 ${openIdx === i ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}`}>
            <p className="px-6 pb-5 pt-4 text-slate-600 text-sm leading-relaxed border-t border-slate-50">{a}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Página: credenciada Elgin (SP ou ABC) ---------- */
type Regiao = 'sp' | 'abc';

const CONTEUDO: Record<Regiao, {
  breadcrumb: string; h1: string; intro: string; local: string; cidades: string; waMsg: string;
  faqExtra: [string, string][]; outra: { href: string; label: string };
}> = {
  sp: {
    breadcrumb: 'Elgin — São Paulo',
    h1: 'Instalação de Ar-Condicionado Elgin em São Paulo com Assistência Técnica Autorizada',
    intro: 'A New Clima é Assistência Técnica Autorizada Elgin para a linha de climatização. Instalamos seu ar-condicionado Elgin do jeito que o fabricante exige, preenchemos o CTI e você mantém a garantia estendida do aparelho.',
    local: 'em São Paulo',
    cidades: 'Atendemos toda a capital: Zona Sul, Zona Oeste, Zona Norte, Zona Leste e Centro, além do ABC Paulista.',
    waMsg: 'Olá! Vim pela página Elgin do site. Comprei um ar-condicionado Elgin e quero instalar com assistência autorizada. Vou mandar fotos do local.',
    faqExtra: [
      ['Vocês atendem quais regiões de São Paulo?', 'Atendemos toda a cidade de São Paulo e o ABC Paulista (Santo André, São Bernardo do Campo, São Caetano do Sul, Diadema e Mauá). Mande sua localização e fotos do local pelo WhatsApp para receber o orçamento.'],
    ],
    outra: { href: '/credenciada-elgin-abc-paulista', label: 'Assistência autorizada Elgin no ABC Paulista' },
  },
  abc: {
    breadcrumb: 'Elgin — ABC Paulista',
    h1: 'Assistência Técnica Autorizada Elgin no ABC Paulista: Instalação com Garantia',
    intro: 'Comprou um ar-condicionado Elgin e mora em Santo André, São Bernardo, São Caetano, Diadema ou Mauá? A New Clima é Assistência Técnica Autorizada Elgin e faz a instalação que mantém a garantia estendida do fabricante, com CTI preenchido.',
    local: 'no ABC Paulista',
    cidades: 'Santo André · São Bernardo do Campo · São Caetano do Sul · Diadema · Mauá — e toda a cidade de São Paulo.',
    waMsg: 'Olá! Vim pela página Elgin ABC do site. Comprei um ar-condicionado Elgin e quero instalar com assistência autorizada. Vou mandar fotos do local.',
    faqExtra: [
      ['Vocês atendem todas as cidades do ABC?', 'Sim. Atendemos Santo André, São Bernardo do Campo, São Caetano do Sul, Diadema e Mauá, além da capital. Mande o endereço e fotos do local pelo WhatsApp para receber o orçamento.'],
      ['Condomínio no ABC exige documentação para instalar?', 'Muitos condomínios pedem regras de posição da condensadora e horário de obra. Seguimos o regimento do prédio e, se precisar, enviamos os dados da empresa para a administração.'],
    ],
    outra: { href: '/instalacao-ar-condicionado-elgin-sao-paulo', label: 'Assistência autorizada Elgin em São Paulo (capital)' },
  },
};

export function ElginCredenciadaView({ regiao }: { regiao: Regiao }) {
  const c = CONTEUDO[regiao];
  const wa = WA(c.waMsg);
  const faq: [string, string][] = [
    ['A New Clima é credenciada pela Elgin?', 'Sim. A New Clima Ar Condicionado (CNPJ 31.925.573/0001-50) recebeu da Elgin o Certificado de Credenciamento como prestadora de serviços de Assistência Técnica Autorizada para a linha de climatização. O certificado está nesta página.'],
    ['Se eu não instalar com credenciada, perco a garantia?', 'Nos modelos Elgin com garantia estendida, como as linhas Eco Inverter, a Elgin informa 3 anos de garantia no aparelho e 10 anos no compressor inverter quando a instalação é feita por empresa credenciada. Instalado por empresa não credenciada, a garantia fica limitada a 1 ano. Confira sempre o manual do seu modelo.'],
    ['O que é o CTI e por que ele importa?', 'O CTI (Controle Técnico de Instalação) é o formulário que acompanha o produto Elgin. Ele é preenchido pelo instalador com os dados da instalação e pode ser solicitado pela Elgin para validar a garantia. Nós preenchemos e entregamos o CTI junto com o serviço.'],
    ['Vocês instalam ar-condicionado Elgin comprado em qualquer loja?', 'Sim. Não importa onde você comprou (loja física, site ou marketplace): instalamos o seu Elgin novo, com nota fiscal, seguindo o manual do fabricante.'],
    ['Quanto custa a instalação de um ar-condicionado Elgin?', 'Depende do modelo, da distância entre as unidades e da infraestrutura elétrica do local. Mande fotos do ambiente, do local da condensadora e do quadro de energia pelo WhatsApp e passamos o orçamento no mesmo dia.'],
    ...c.faqExtra,
  ];

  return (
    <div className="pt-10 pb-20">
      {/* Hero */}
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <nav className="flex items-center gap-2 text-blue-100/50 text-sm mb-6" aria-label="breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Início</Link>
            <span>/</span>
            <span className="text-white font-medium">{c.breadcrumb}</span>
          </nav>
          <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-3 py-1 rounded-full text-white text-xs font-bold uppercase tracking-widest mb-6">
                <ShieldCheck size={14} /> Assistência Técnica Autorizada Elgin
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight mb-6">{c.h1}</h1>
              <p className="text-lg text-blue-100/80 mb-8 max-w-2xl">{c.intro}</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={wa} rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-success text-white font-bold py-4 px-8 rounded-xl hover:-translate-y-0.5 transition-all shadow-lg">
                  <MessageSquare size={20} /> Pedir orçamento de instalação
                </a>
                <a href="tel:+5511963462516" className="inline-flex items-center justify-center gap-2 border-2 border-white/20 text-white font-bold py-4 px-8 rounded-xl hover:bg-white/10 transition-all">
                  <Phone size={20} /> (11) 96346-2516
                </a>
              </div>
              <p className="text-blue-100/50 text-sm mt-4">Garantia Elgin preservada · CTI preenchido · Orçamento pelo WhatsApp</p>
            </div>
            <CertificadoElginCard />
          </div>
        </div>
      </section>

      {/* Garantia */}
      <section className="py-12 bg-amber-50 border-y border-amber-100">
        <div className="container mx-auto px-4 max-w-4xl flex items-start gap-4">
          <div className="w-10 h-10 bg-amber-400 rounded-xl flex items-center justify-center shrink-0">
            <AlertTriangle size={20} className="text-white" />
          </div>
          <div>
            <h2 className="font-bold text-amber-900 mb-1">Instalou com qualquer um? A garantia pode cair para 1 ano</h2>
            <p className="text-amber-800 leading-relaxed">
              Nos modelos Elgin com garantia estendida, a Elgin dá <strong>3 anos de garantia no aparelho e 10 anos no compressor</strong> quando a
              instalação é feita por empresa credenciada. Sem isso, a garantia fica limitada a 1 ano. A diferença de preço entre um instalador
              qualquer e uma assistência autorizada é pequena perto do custo de um compressor.
            </p>
          </div>
        </div>
      </section>

      {/* Comparativo */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-8">Credenciada Elgin x instalador comum</h2>
          <div className="overflow-x-auto rounded-2xl border border-slate-200">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-primary">
                <tr>
                  <th className="p-4 text-left">Nos modelos com garantia estendida</th>
                  <th className="p-4 text-left">Instalação por credenciada Elgin</th>
                  <th className="p-4 text-left">Instalação por não credenciado</th>
                </tr>
              </thead>
              <tbody className="text-slate-600">
                <tr className="border-t border-slate-100"><td className="p-4 font-medium">Garantia do aparelho</td><td className="p-4 font-bold text-success">3 anos</td><td className="p-4">1 ano</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-medium">Garantia do compressor inverter</td><td className="p-4 font-bold text-success">10 anos</td><td className="p-4">Limitada</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-medium">CTI preenchido pela empresa</td><td className="p-4 font-bold text-success">Sim</td><td className="p-4">Nem sempre</td></tr>
                <tr className="border-t border-slate-100"><td className="p-4 font-medium">Instalação conforme manual Elgin</td><td className="p-4 font-bold text-success">Sim</td><td className="p-4">Depende do técnico</td></tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-400 mt-3">Prazos conforme informado pela Elgin para linhas como Eco Inverter. Confira o manual e o termo de garantia do seu modelo.</p>
        </div>
      </section>

      {/* O que fazemos */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-8">O que a New Clima faz no seu Elgin {c.local}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'Instalação de split hi-wall Elgin (Eco Inverter, Eco Dream e outras linhas)',
              'Instalação de cassete e piso-teto Elgin para empresas e comércio',
              'Preenchimento e entrega do CTI (Controle Técnico de Instalação)',
              'Vácuo, teste de estanqueidade e carga conforme o manual do fabricante',
              'Manutenção preventiva e higienização para manter o aparelho em dia',
              'Garantia do serviço de instalação por escrito',
            ].map((s, i) => (
              <div key={i} className="flex items-start gap-3 p-5 bg-white rounded-2xl border border-slate-100">
                <CheckCircle2 size={20} className="text-success shrink-0 mt-0.5" />
                <span className="text-slate-700 font-medium text-sm">{s}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-8 text-center">Como funciona</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { n: '01', t: 'Mande fotos pelo WhatsApp', d: 'Modelo do aparelho, ambiente, local da condensadora e quadro de energia.' },
              { n: '02', t: 'Receba o orçamento', d: 'Valor fechado por escrito no mesmo dia, com tudo o que está incluso.' },
              { n: '03', t: 'Instalação + CTI', d: 'Instalamos conforme o manual Elgin e entregamos o CTI preenchido para a sua garantia.' },
            ].map((s) => (
              <div key={s.n} className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="text-success font-extrabold text-2xl mb-2">{s.n}</div>
                <h3 className="font-bold text-primary mb-2">{s.t}</h3>
                <p className="text-slate-500 text-sm">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-2xl font-extrabold text-primary mb-8">Perguntas frequentes sobre a assistência autorizada Elgin</h2>
          <Faq items={faq} />
        </div>
      </section>

      {/* Regiões + links */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 max-w-4xl">
          <h2 className="text-xl font-bold text-primary mb-3">Onde atendemos</h2>
          <p className="text-slate-500 text-sm mb-4">{c.cidades}</p>
          <div className="flex flex-col gap-2">
            <Link href={c.outra.href} className="text-primary-light font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">{c.outra.label} <ArrowRight size={13} /></Link>
            <Link href="/blog/garantia-ar-condicionado-elgin-3-anos" className="text-primary-light font-bold text-sm flex items-center gap-1 hover:gap-2 transition-all">Garantia Elgin de 3 anos: como não perder <ArrowRight size={13} /></Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <FileCheck2 size={40} className="text-success mx-auto mb-4" />
          <h2 className="text-3xl font-extrabold text-white mb-4">Instale seu Elgin com quem a Elgin autorizou</h2>
          <p className="text-blue-100/70 mb-8">Mande as fotos do local e receba o orçamento no mesmo dia.</p>
          <a href={wa} rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-success text-white font-bold py-4 px-10 rounded-xl shadow-xl hover:-translate-y-0.5 transition-all">
            <MessageSquare size={20} /> Falar no WhatsApp
          </a>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        }) }}
      />
    </div>
  );
}

/* ---------- Post do blog ---------- */
export function BlogGarantiaElgin() {
  const wa = WA('Olá! Li o artigo sobre a garantia Elgin no site e quero instalar meu ar-condicionado Elgin com assistência autorizada.');
  return (
    <article className="py-12 max-w-4xl mx-auto">
      <div className="space-y-6 mb-12">
        <span className="inline-block bg-ice text-primary-light text-xs font-bold tracking-widest uppercase px-3 py-1 rounded-full">Garantia</span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-primary leading-tight">Garantia do Ar-Condicionado Elgin: Como Não Perder os 3 Anos (e os 10 do Compressor)</h1>
        <div className="flex flex-wrap gap-6 text-sm text-slate-400 font-medium border-b border-slate-100 pb-6">
          <div className="flex items-center gap-2"><Clock size={16} /> 16 de Dezembro, 2026</div>
          <div className="flex items-center gap-2"><User size={16} /> Equipe Técnica New Clima</div>
          <div className="flex items-center gap-2"><Tag size={16} /> Garantia</div>
        </div>
      </div>

      <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed space-y-6 text-lg">
        <p>
          Quem compra um ar-condicionado Elgin das linhas mais recentes, como o Eco Inverter, costuma ver nas lojas a promessa de
          <strong> 3 anos de garantia no aparelho e 10 anos no compressor inverter</strong>. O que pouca gente lê é a condição: essa garantia
          estendida só vale se a instalação for feita por uma <strong>empresa credenciada Elgin</strong>. Instalado por qualquer outro técnico,
          a garantia fica limitada a 1 ano.
        </p>

        <h2 className="text-2xl font-extrabold text-primary">O que a Elgin exige para manter a garantia</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li><strong>Instalação por empresa credenciada ou assistência autorizada Elgin.</strong> O próprio manual de instalação da Elgin é destinado à rede autorizada e aos instaladores credenciados.</li>
          <li><strong>CTI preenchido.</strong> O Controle Técnico de Instalação acompanha o produto. O instalador preenche com os dados do serviço, e a Elgin pode pedir esse documento para validar a garantia.</li>
          <li><strong>Instalação e manutenção bem feitas.</strong> A preservação da garantia depende da qualidade da instalação e da manutenção do equipamento.</li>
          <li><strong>Nota fiscal guardada</strong>, tanto do aparelho quanto do serviço de instalação.</li>
        </ul>

        <h2 className="text-2xl font-extrabold text-primary">Na prática: 3 anos x 1 ano</h2>
        <div className="overflow-x-auto not-prose">
          <table className="w-full text-sm border border-slate-200">
            <thead className="bg-slate-50 text-primary"><tr><th className="p-3 border border-slate-200 text-left">Item</th><th className="p-3 border border-slate-200 text-left">Credenciada Elgin</th><th className="p-3 border border-slate-200 text-left">Não credenciado</th></tr></thead>
            <tbody>
              <tr><td className="p-3 border border-slate-200">Garantia do aparelho</td><td className="p-3 border border-slate-200 font-bold text-success">3 anos</td><td className="p-3 border border-slate-200">1 ano</td></tr>
              <tr><td className="p-3 border border-slate-200">Compressor inverter</td><td className="p-3 border border-slate-200 font-bold text-success">10 anos</td><td className="p-3 border border-slate-200">Limitada</td></tr>
            </tbody>
          </table>
          <p className="text-xs text-slate-400 mt-2">Prazos informados para linhas como Eco Inverter. Confira o termo de garantia do seu modelo.</p>
        </div>
        <p>
          Um compressor inverter é a peça mais cara do ar-condicionado. Economizar alguns reais com um instalador sem credenciamento pode
          significar pagar do próprio bolso por um defeito que estaria coberto no segundo ou terceiro ano.
        </p>

        <h2 className="text-2xl font-extrabold text-primary">Como saber se o instalador é credenciado</h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>Peça o <strong>certificado de credenciamento</strong> emitido pela Elgin, com o CNPJ da empresa.</li>
          <li>Confirme que a empresa vai <strong>preencher e entregar o CTI</strong>.</li>
          <li>Desconfie de quem diz que "tanto faz quem instala": para a garantia estendida, não faz.</li>
        </ul>

        <h2 className="text-2xl font-extrabold text-primary">A New Clima é Assistência Técnica Autorizada Elgin</h2>
        <p>
          A New Clima Ar Condicionado recebeu da Elgin o Certificado de Credenciamento como prestadora de serviços de Assistência Técnica
          Autorizada para a linha de climatização. Atendemos São Paulo e o ABC Paulista e entregamos o CTI preenchido em toda instalação Elgin.
        </p>
        <div className="not-prose max-w-md"><CertificadoElginCard /></div>
        <p>
          Veja como funciona a instalação nas páginas de <Link href="/instalacao-ar-condicionado-elgin-sao-paulo" className="text-primary-light font-bold underline">assistência autorizada Elgin em São Paulo</Link> e
          no <Link href="/credenciada-elgin-abc-paulista" className="text-primary-light font-bold underline">ABC Paulista</Link>.
        </p>
      </div>

      <div className="mt-16 p-8 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col md:flex-row items-center justify-between gap-8">
        <div>
          <h2 className="text-xl font-bold text-primary mb-2">Vai instalar um Elgin?</h2>
          <p className="text-slate-500 text-sm">Mande fotos do local pelo WhatsApp e receba o orçamento no mesmo dia.</p>
        </div>
        <a href={wa} rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-success text-white font-bold py-4 px-8 rounded-xl transition-all hover:-translate-y-0.5 shadow-lg shadow-success/20">
          <MessageSquare size={20} /> Pedir orçamento
        </a>
      </div>
    </article>
  );
}
