"use client";

import { useEffect, useMemo } from "react";
import { CanvasTexture, SRGBColorSpace } from "three";

/** Pintura procedural por fachada: varia as cores e preserva os vãos 3D. */
export default function FachadaGrafitada({largura, altura, profundidade, cor, seed, position=[0,0,0]}: {
  largura:number; altura:number; profundidade:number; cor:string; seed:number; position?:[number,number,number];
}) {
  const arte = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256; canvas.height = 128;
    const ctx = canvas.getContext("2d")!;
    const paletas = [["#e86b43","#f1c64c","#226c75"],["#d85462","#f0bd48","#367f85"],["#8168a0","#e89b43","#45a09b"],["#dd6b38","#47a099","#e6ce73"]];
    const cores = paletas[seed % paletas.length];
    ctx.fillStyle = cor; ctx.fillRect(0, 0, 256, 128);
    ctx.globalAlpha = .66;
    ctx.fillStyle = "#24353a";
    ctx.beginPath(); ctx.moveTo(0,102);ctx.lineTo(35,67);ctx.lineTo(72,82);ctx.lineTo(102,55);ctx.lineTo(149,78);ctx.lineTo(190,55);ctx.lineTo(256,79);ctx.lineTo(256,118);ctx.lineTo(0,128);ctx.closePath();ctx.fill();
    ctx.fillStyle=cores[0];ctx.beginPath();ctx.moveTo(0,100);ctx.lineTo(42,74);ctx.lineTo(81,88);ctx.lineTo(104,66);ctx.lineTo(146,85);ctx.lineTo(188,66);ctx.lineTo(256,91);ctx.lineTo(256,112);ctx.lineTo(0,121);ctx.closePath();ctx.fill();
    ctx.strokeStyle=cores[1];ctx.lineWidth=7;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(-8,104);ctx.bezierCurveTo(45,75,70,118,123,80);ctx.bezierCurveTo(165,48,199,98,263,72);ctx.stroke();
    ctx.fillStyle=cores[2];for(let i=0;i<8;i++){const x=(i*47+seed*13)%256,y=35+(i*23+seed*7)%75;ctx.beginPath();ctx.arc(x,y,3+(i%3)*2,0,Math.PI*2);ctx.fill();}
    const palavras=["RUA","019","ARTE","SKATE","SOM","HIP HOP"];
    ctx.globalAlpha = .94;
    ctx.textAlign="center";ctx.textBaseline="middle";ctx.font=`900 ${seed%6===5?30:42}px Impact, sans-serif`;
    ctx.lineJoin="round";ctx.lineWidth=9;ctx.strokeStyle="#263538";ctx.strokeText(palavras[seed%palavras.length],128,98,216);
    ctx.fillStyle="#f6df9a";ctx.fillText(palavras[seed%palavras.length],128,75,216);
    ctx.globalAlpha=1;
    const textura = new CanvasTexture(canvas); textura.colorSpace=SRGBColorSpace; textura.needsUpdate=true;
    return textura;
  }, [cor, seed]);
  useEffect(() => () => arte.dispose(), [arte]);
  return <mesh position={position} castShadow receiveShadow>
    <boxGeometry args={[largura,altura,profundidade]} />
    {[0,1,2,3,4,5].map(face => <meshStandardMaterial key={face} attach={`material-${face}`} color={face===2||face===3?cor:"white"} map={face===2||face===3?null:arte} roughness={0.94} />)}
  </mesh>;
}
