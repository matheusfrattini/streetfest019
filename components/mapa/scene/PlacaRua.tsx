"use client";
import IconeSeta from "@/components/IconeSeta";

import { Html } from "@react-three/drei";
import { useEffect, useState } from "react";

/** Placa do bairro: a inscrição fica visível e os demais dados abrem sob demanda. */
export default function PlacaRua() {
  const [aberta, setAberta] = useState(false);
  useEffect(() => {
    if (!aberta) return;
    const fechar = (event: KeyboardEvent) => { if (event.key === "Escape") setAberta(false); };
    window.addEventListener("keydown", fechar);
    return () => window.removeEventListener("keydown", fechar);
  }, [aberta]);
  return <group position={[-8.05, 0, 4.65]}>
    <mesh position={[0,.55,0]} castShadow><cylinderGeometry args={[.035,.045,1.1,8]}/><meshStandardMaterial color="#a4a09a" roughness={.75}/></mesh>
    <Html position={[0,1.2,0]} center zIndexRange={[30,20]} style={{pointerEvents:"auto"}}>
      <div className="placa-rua" onPointerDown={event=>event.stopPropagation()} onClick={event=>event.stopPropagation()} onKeyDown={event=>{if(event.key==="Escape")setAberta(false)}}>
        <button type="button" className="placa-rua-nome" aria-expanded={aberta} aria-controls="placa-rua-informacoes" aria-label="Rua Street Fest: ver informações" onClick={()=>setAberta(v=>!v)}>
          <span>STREET FEST</span><span className="placa-rua-seta"><IconeSeta /></span>
        </button>
        <div id="placa-rua-informacoes" className={"placa-rua-info"+(aberta?" aberta":"")} aria-hidden={!aberta}>
          <span>BAIRRO</span><strong>A Rua é Nossa</strong><span>CIDADE</span><strong>019</strong>
        </div>
      </div>
    </Html>
  </group>;
}
