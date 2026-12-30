import IconeWhatsapp from "@/components/IconeWhatsapp";
import IconeSeta from "@/components/IconeSeta";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import FormularioContato from "@/components/FormularioContato";
import IconeInstagram from "@/components/IconeInstagram";
import Titulo from "@/components/Titulo";
import { apoio, apoioInstitucional } from "@/data/apoio";
import { urlPublica } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Contato — Street Fest 019",
  description: "Entre em contato com o Street Fest 019 para conversar sobre parcerias, apoio e iniciativas de cultura de rua em Campinas.",
  ...(urlPublica("contato") ? { alternates: { canonical: urlPublica("contato") } } : {}),
};

export default function ContatoPage() {
  return <>
    <section id="contato" className="final contato-intro">
      <div className="wrap">
        <p className="label" data-reveal>Contato</p>
        <Titulo>Bora movimentar a rua juntos?</Titulo>
        <p className="lede" data-reveal>Patrocínio, parceria, edital ou uma ideia solta — chama a gente.</p>
        <div className="ctas contato-redes" data-reveal>
          <a className="btn btn-ghost btn-insta" href="https://www.instagram.com/streetfest019/" target="_blank" rel="noopener noreferrer" aria-label="Instagram do Street Fest 019: @streetfest019"><span><IconeInstagram />@streetfest019</span></a>
          <a className="btn btn-ghost btn-whatsapp" href="https://wa.me/5519991206704" target="_blank" rel="noopener noreferrer"><span><IconeWhatsapp />WhatsApp</span></a>
          <span className="contato-email-pendente">E-mail em breve</span>
        </div>
      </div>
    </section>
    <section className="contato-form-secao" style={{ "--acc": "var(--vermelho)" } as CSSProperties}>
      <div className="wrap contato-form-grid">
        <div><p className="label" data-reveal>Escreva pra gente</p><Titulo>Vamos conversar</Titulo><p className="lede">Conte sua ideia e prepare sua mensagem para o WhatsApp.</p></div>
        <FormularioContato />
      </div>
    </section>
    <section id="apoiadores" style={{ "--acc": "var(--amarelo)" } as CSSProperties}>
      <div className="wrap">
        <p className="label" data-reveal>Apoio</p>
        <Titulo>Empresas que acreditaram no nosso trabalho</Titulo>
        <ul className="apoio-lista">
          {apoio.map(item => <li key={item.nome}>{item.url ? <a href={item.url} target="_blank" rel="noopener noreferrer">{item.nome}<IconeSeta /></a> : <span>{item.nome}</span>}</li>)}
        </ul>
        <h3 className="apoio-institucional-titulo">Apoios institucionais</h3>
        <ul className="apoio-institucional">{apoioInstitucional.map(nome => <li key={nome}>{nome}</li>)}</ul>
      </div>
    </section>
  </>;
}
