"use client";
import IconeSeta from "@/components/IconeSeta";
import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { eventos, formatarData } from "@/data/eventos";
const Cidade = dynamic(() => import("./Cidade3D"), { ssr: false });

export default function MapaBairro({aoEscolher,aoLer}:{aoEscolher?:(n:number)=>void;aoLer?:(texto:string)=>void}) {
 const caixa=useRef<HTMLDivElement>(null); const detalhe=useRef<HTMLButtonElement>(null); const [visivel,setVisivel]=useState(false); const [webgl,setWebgl]=useState(true); const [reduzir,setReduzir]=useState(false);
 const [ativo,setAtivo]=useState<number|null>(null); const [selecionado,setSelecionado]=useState<number|null>(null); const [lista,setLista]=useState(false);
 useEffect(()=>{const observer=new IntersectionObserver(([e])=>setVisivel(e.isIntersecting),{rootMargin:"200px"});if(caixa.current)observer.observe(caixa.current);try{const c=document.createElement("canvas");setWebgl(Boolean(c.getContext("webgl2")||c.getContext("webgl")))}catch{setWebgl(false)} const mq=window.matchMedia("(prefers-reduced-motion: reduce)");const atualizar=()=>setReduzir(mq.matches);atualizar();mq.addEventListener("change",atualizar);return()=>{observer.disconnect();mq.removeEventListener("change",atualizar);document.body.style.cursor=""}},[]);
 useEffect(()=>{if(selecionado!==null) detalhe.current?.focus({preventScroll:true})},[selecionado]);
 const apontar=(n:number)=>{if(selecionado!==null)return;setAtivo(n);aoLer?.(`evento ${String(n).padStart(2,"0")}`)};
 const selecionar=(n:number)=>{setAtivo(n);setSelecionado(n);setLista(false);aoLer?.(`evento ${String(n).padStart(2,"0")}`)};
 const voltar=()=>{setSelecionado(null);setAtivo(null);aoLer?.("rest")};
 const atual=eventos.find(e=>e.numero===(selecionado??ativo));
 return <div className="bairro-experiencia" ref={caixa}>
  <div className="bairro-cena">
   {visivel&&webgl&&<Cidade ativo={selecionado??ativo} selecionado={selecionado} aoApontar={apontar} aoEscolher={selecionar} reduzir={reduzir}/>}
   <div className="bairro-legenda"><span>STREET FEST 019 / CAMPINAS</span><strong>Uma cidade.<br/>Muitas histórias.</strong><small>{webgl?"Toque ou clique em um quarteirão":"Explore os eventos pela lista"}</small></div>
   <div className="bairro-cena-controles"><button type="button" aria-expanded={lista} aria-controls="lista-eventos-mapa" onClick={()=>setLista(v=>!v)}>{lista?"Fechar lista":"Explorar eventos"} <IconeSeta /></button>{selecionado!==null&&<button type="button" onClick={voltar}><IconeSeta direcao="esquerda" /> Visão geral</button>}</div>
  </div>
  {lista&&<div id="lista-eventos-mapa" className="bairro-lista" aria-label="Lista de eventos">{eventos.map(e=><button type="button" key={e.numero} onFocus={()=>apontar(e.numero)} onClick={()=>{selecionar(e.numero);caixa.current?.querySelector(".bairro-cena")?.scrollIntoView({behavior:reduzir?"auto":"smooth",block:"center"})}}><span>{String(e.numero).padStart(2,"0")}</span><strong>{e.nome??"Em breve"}</strong><IconeSeta /></button>)}</div>}
  <div className="bairro-detalhe" aria-live="polite">{atual?<><div><span className="bairro-numero">QUARTEIRÃO {String(atual.numero).padStart(2,"0")}</span><strong>{atual.nome??"Em breve"}</strong><span>{[atual.data&&formatarData(atual.data),atual.local].filter(Boolean).join(" · ")}</span></div>{selecionado!==null&&<button ref={detalhe} type="button" onClick={()=>aoEscolher?.(selecionado)}>Conhecer evento <IconeSeta /></button>}</>:<span>Escolha um quarteirão para descobrir sua história.</span>}</div>
 </div>;
}
