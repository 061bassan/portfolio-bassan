import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Inter, JetBrains_Mono, Shantell_Sans } from "next/font/google";
import { htmlLang, isLocale, locales, type Locale } from "@/lib/i18n";
import { profile } from "@/content/profile";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
  // Rótulos e números: não disputa a rede com o texto principal na primeira pintura
  preload: false,
});

/** Traço de mão, mas reto e legível: palavra "manual" do título e a anotação dos projetos. */
const hand = Shantell_Sans({
  variable: "--font-hand",
  subsets: ["latin"],
  display: "swap",
  weight: "500",
  // Uma palavra só: chega depois sem atrasar o resto
  preload: false,
});

type Params = Promise<{ locale: string }>;

/**
 * Reveal das seções abaixo da dobra, instalado antes da hidratação do React.
 * Só adiciona a classe "js" se houver IntersectionObserver; sem ela tudo fica visível.
 */
const revealScript = `(function(){if(!('IntersectionObserver' in window))return;var d=document.documentElement;d.classList.add('js');var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target);}});},{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('.reveal').forEach(function(el){io.observe(el);});})();`;

/**
 * Assinatura do site, sem React:
 * 1. a grade do fundo acende em dourado perto do cursor, só no espaço vazio (some sobre texto e cards;
 *    só mouse, nunca com movimento reduzido);
 * 2. um recado no console para quem abrir o DevTools (o princípio "a regra mora no banco").
 */
const signatureScript = `(function(){var a=document.querySelector('.ambient');if(a&&matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){var f=0,x=0,y=0,sp=a.querySelector('.ambient-spot'),si=a.querySelector('.ambient-spot-inner');var q='p,h1,h2,h3,h4,li,dt,dd,a,button,label,input,textarea,img,svg,figure,.card';var o=false;addEventListener('pointermove',function(e){x=e.clientX;y=e.clientY;o=!!(e.target&&e.target.closest&&e.target.closest(q));if(f)return;f=requestAnimationFrame(function(){f=0;sp.style.transform='translate3d('+(x-220)+'px,'+(y-220)+'px,0)';si.style.transform='translate3d('+(220-x)+'px,'+(220-y)+'px,0)';a.classList.toggle('has-cursor',!o);});},{passive:true});document.documentElement.addEventListener('pointerleave',function(){a.classList.remove('has-cursor');});}var pt=document.documentElement.lang.indexOf('pt')===0;var t=pt?['Abriu o DevTools? Bom instinto.','Daqui dá para chamar qualquer API direto, e é exatamente por isso que, nos meus sistemas, a regra mora no banco e não na tela.','Quer ver como eu escrevo código? github.com/061bassan','Ou me conte qual rotina devia ser software: devbassanlopes@gmail.com']:['Opened DevTools? Good instinct.','From here you can call any API directly, which is exactly why, in my systems, the rules live in the database and not on the screen.','Want to see how I write code? github.com/061bassan','Or tell me which routine should be software: devbassanlopes@gmail.com'];console.log('%c'+t[0]+'%c\\n\\n'+t[1]+'\\n\\n'+t[2]+'\\n'+t[3],'font:600 16px system-ui;color:#d6b55f','font:13px system-ui;color:#9aa5b5;line-height:1.5');})();`;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : "pt";
  const title = profile.seo.title[locale];
  const description = profile.seo.description[locale];

  return {
    metadataBase: new URL(profile.siteUrl),
    title,
    description,
    alternates: {
      canonical: `/${locale}`,
      languages: { "pt-BR": "/pt", en: "/en", "x-default": "/pt" },
    },
    openGraph: {
      title,
      description,
      url: `/${locale}`,
      siteName: profile.name,
      locale: locale === "pt" ? "pt_BR" : "en_US",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Params;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <html
      lang={htmlLang[locale]}
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrains.variable} ${hand.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <div className="ambient" aria-hidden>
          <div className="ambient-blob ambient-blob-a" />
          <div className="ambient-blob ambient-blob-b" />
          <div className="ambient-grid" />
          <div className="ambient-spot">
            <div className="ambient-spot-inner">
              <div className="ambient-grid ambient-grid-gold" />
            </div>
          </div>
        </div>
        {children}
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
        <script dangerouslySetInnerHTML={{ __html: signatureScript }} />
      </body>
    </html>
  );
}
