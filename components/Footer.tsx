import Image from "next/image";
import Link from "next/link";
import IconeInstagram from "@/components/IconeInstagram";
import IconeWhatsapp from "@/components/IconeWhatsapp";

export default function Footer() {
  return (
    <footer className="rodape">
      <div className="wrap rodape-conteudo">
        <div className="rodape-topo">
          <div className="rodape-apresentacao">
            <p className="rodape-etiqueta">Campinas / SP · Desde 2022</p>
            <h2>A rua é nossa.<br /><span>O futuro também.</span></h2>
            <p className="rodape-texto">O Street Fest 019 é um projeto cultural que conecta juventudes, arte e esporte. Juntos, ocupamos a cidade, compartilhamos histórias e fortalecemos a cultura de rua.</p>
            <div className="rodape-redes">
              <a href="https://wa.me/5519991206704" target="_blank" rel="noopener noreferrer" className="rodape-rede"><IconeWhatsapp /> WhatsApp <span className="sr-only">(abre em nova aba)</span></a>
              <a href="https://www.instagram.com/streetfest019/" target="_blank" rel="noopener noreferrer" className="rodape-rede"><IconeInstagram /> Instagram <span className="sr-only">(abre em nova aba)</span></a>
            </div>
          </div>
          <div className="rodape-colagem" aria-hidden="true">
            <div className="rodape-foto rodape-foto-1"><Image src="/fotos/linguagens/skate-1.webp" alt="" width={400} height={600} /></div>
            <div className="rodape-foto rodape-foto-2"><Image src="/fotos/linguagens/graffiti-2.webp" alt="" width={400} height={600} /></div>
            <div className="rodape-foto rodape-foto-3"><Image src="/fotos/linguagens/breaking-1.webp" alt="" width={400} height={600} /></div>
            <span className="rodape-colagem-legenda">Cultura de rua<br />em movimento</span>
          </div>
        </div>
        <div className="rodape-base">
          <div className="rodape-explorar">
            <p className="rodape-etiqueta">Explore o Street</p>
            <nav aria-label="Navegação do rodapé">
              <Link href="/quem-somos">Quem somos</Link>
              <Link href="/#frentes">Linguagens</Link>
              <Link href="/eventos">Eventos</Link>
              <Link href="/tag">Tags</Link>
              <Link href="/contato">Contato</Link>
            </nav>
          </div>
          <Link className="rodape-marca" href="/" aria-label="Street Fest 019 — página inicial">
            <span>Street<br />Fest <em>019</em></span>
            <Image src="/macaco-escuro.webp" alt="" width={640} height={528} />
          </Link>
        </div>
        <div className="rodape-fim"><span>Street Fest 019 · Cultura de rua em movimento</span><span>Campinas e região</span></div>
      </div>
    </footer>
  );
}
