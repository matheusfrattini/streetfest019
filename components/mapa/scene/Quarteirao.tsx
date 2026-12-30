"use client";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { Html } from "@react-three/drei";
import Cultura from "./Cultura";
import FachadaGrafitada from "./FachadaGrafitada";
import { DataTexture, Group, MathUtils, RepeatWrapping, SRGBColorSpace, type Texture } from "three";

const tintas = ["#e42313", "#f26c55", "#feb101", "#ffce59", "#006a54", "#56ad8d", "#6f26a9", "#af77c6"];
const telhas = ["#9b5945", "#ad6c51", "#7c5144"];
function textura(tipo: "tijolo" | "telha") {
  const n=64, pixels=new Uint8Array(n*n*4);
  for(let y=0;y<n;y++) for(let x=0;x<n;x++){const i=(y*n+x)*4; const ruido=((x*17+y*29+(x*y)%13)%19)-9; const junta=tipo==="tijolo" ? y%16<2 || ((x+(Math.floor(y/16)%2)*16)%32<2) : y%13<2 || x%8<1; const cor=junta?170:236+ruido; pixels[i]=cor;pixels[i+1]=cor;pixels[i+2]=cor;pixels[i+3]=255;}
  const t=new DataTexture(pixels,n,n);t.colorSpace=SRGBColorSpace;t.wrapS=t.wrapT=RepeatWrapping;t.repeat.set(2,2);t.needsUpdate=true;return t;
}
const telhado=textura("telha");
const Box = ({position, size, color, map}: {position:[number,number,number]; size:[number,number,number]; color:string; map?:Texture}) => <mesh position={position} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} map={map} roughness={0.94}/></mesh>;

function Arvore({x,z,escala=1}: {x:number;z:number;escala?:number}) {
  return <group position={[x,0,z]} scale={escala}>
    <mesh position={[0,.52,0]} castShadow><cylinderGeometry args={[.06,.09,1,6]}/><meshStandardMaterial color="#705744"/></mesh>
    <mesh position={[0,1.24,0]} castShadow><icosahedronGeometry args={[.48,1]}/><meshStandardMaterial color="#6e8058" roughness={1}/></mesh>
    <mesh position={[.2,1.12,.05]} castShadow><icosahedronGeometry args={[.3,0]}/><meshStandardMaterial color="#819064" roughness={1}/></mesh>
  </group>;
}
function Casa({seed, x,z}: {seed:number;x:number;z:number}) {
  const w = .87+(seed%3)*.12, d=.95+((seed+1)%3)*.1, h=.65+(seed%5)*.19;
  const cor=tintas[seed%tintas.length], roof=telhas[seed%3], sobrado=seed%3===0, loja=seed%7===0;
  return <group position={[x, .2, z]}>
    <FachadaGrafitada position={[0,h/2,0]} largura={w} altura={h} profundidade={d} cor={cor} seed={seed}/>
    {sobrado && <FachadaGrafitada position={[-.12,h+.24,-.08]} largura={w*.72} altura={.48} profundidade={d*.78} cor={tintas[(seed+2)%tintas.length]} seed={seed+2}/>}
    {seed%3===1 ? <group position={[0,h+.09,0]}><mesh rotation={[0,Math.PI/4,0]} position={[0,.08,0]} castShadow><coneGeometry args={[w*.82,.38,4]}/><meshStandardMaterial color={roof} roughness={1}/></mesh></group> : <Box position={[0,h+.055,0]} size={[w+.08,.11,d+.08]} color={seed%2 ? roof : "#b5a995"} map={seed%2 ? telhado : undefined}/>}
    <Box position={[0,.23,d/2+.012]} size={[.23,.44,.035]} color="#57463e"/>
    <Box position={[-w*.3,.49,d/2+.018]} size={[.22,.23,.04]} color="#403f3a"/>
    <Box position={[-w*.3,.49,d/2+.042]} size={[.16,.17,.01]} color="#9bb8b2"/>
    {h>1 && <Box position={[w*.22,h*.72,d/2+.025]} size={[.24,.2,.04]} color="#809e9a"/>}
    {loja && <><Box position={[0,.65,d/2+.11]} size={[w*.9,.07,.28]} color="#d7c9a1"/><Box position={[0,.57,d/2+.25]} size={[w*.9,.12,.035]} color={seed%2 ? "#b65841":"#5c8a80"}/></>}
    {seed%2===0 && <mesh position={[w*.25,h+(sobrado?.7:.23),-d*.25]} castShadow><cylinderGeometry args={[.105,.11,.2,8]}/><meshStandardMaterial color="#497f96"/></mesh>}
    {seed%3===0 && <><Box position={[0,h*.7,d/2+.09]} size={[w*.8,.08,.17]} color="#d2c2a8"/><Box position={[0,h*.94,d/2+.16]} size={[w*.8,.035,.035]} color="#615f56"/><Box position={[-w*.34,h*.82,d/2+.16]} size={[.025,.25,.025]} color="#615f56"/><Box position={[w*.34,h*.82,d/2+.16]} size={[.025,.25,.025]} color="#615f56"/></>}
    {seed%4===0 && <><Box position={[w/2+.07,.46,0]} size={[.13,.9,.025]} color="#746759"/><Box position={[w/2+.1,.76,0]} size={[.2,.035,.5]} color="#746759"/></>}
  </group>;
}
function Praca(){ return <group>
  <Box position={[0,.23,0]} size={[2.65,.08,2.65]} color="#afa78b"/>
  <Box position={[0,.29,0]} size={[1.15,.05,1.15]} color="#c6ad83"/>
  <Arvore x={-.9} z={-.8} escala={1.05}/><Arvore x={.9} z={.75} escala={.9}/>
  <Box position={[.5,.34,-.65]} size={[.65,.12,.2]} color="#6d5645"/>
  <Box position={[-.6,.32,.58]} size={[.7,.08,.28]} color="#7e6a56"/>
  <Box position={[.8,.43,-.8]} size={[.28,.3,.28]} color="#8b9b72"/>
</group> }
export function Quarteirao({numero,ativo,aoApontar,aoEscolher,reduzir}: {numero:number;ativo:boolean;aoApontar:(n:number)=>void;aoEscolher:(n:number)=>void;reduzir:boolean}) {
  const grupo=useRef<Group>(null); const col=(numero-1)%5,row=Math.floor((numero-1)/5);
  useFrame((_,dt)=>{if(grupo.current) grupo.current.position.y=reduzir ? (ativo?.18:0) : MathUtils.damp(grupo.current.position.y,ativo?.18:0,7,dt)});
  return <group ref={grupo} name={`Bairro_${String(numero).padStart(2,"0")}`} position={[(col-2)*3.3,0,(row-1)*3.3]} onPointerOver={e=>{e.stopPropagation();document.body.style.cursor="pointer";aoApontar(numero)}} onPointerOut={()=>{document.body.style.cursor=""}} onClick={e=>{e.stopPropagation();aoEscolher(numero)}}>
    <Box position={[0,.08,0]} size={[2.84,.16,2.84]} color={ativo?"#ddc394":"#a89d89"}/>
    <Html position={[0, numero >= 7 && numero <= 9 ? 1.8 : 2.3, 0]} center zIndexRange={[10, 0]} style={{pointerEvents:"none"}}><span aria-hidden="true" className={"bairro-marcador" + (ativo ? " ativo" : "")}>{String(numero).padStart(2,"0")}</span></Html>
    {numero>=7 && numero<=9 ? <Cultura tipo={numero===7?"skate":numero===8?"dj":"basquete"}/> : <>
      <Box position={[0,.17,0]} size={[2.55,.05,2.55]} color="#877c6e"/>
      {[0,1,2,3].map(i=><Casa key={i} seed={numero*5+i} x={(i%2-.5)*1.24} z={(Math.floor(i/2)-.5)*1.22}/>)}
      {numero%3===0 && <Arvore x={1.06} z={1.04} escala={.55}/>}
      {numero%4===0 && <FachadaGrafitada position={[0,.33,1.24]} largura={1.15} altura={.3} profundidade={.08} cor="#d5b988" seed={numero}/>}
    </>}
  </group>;
}
export function Ruas() {return <group>
  <Box position={[0,-.38,0]} size={[17.5,.3,10.9]} color="#786348"/>
  <Box position={[0,-.21,0]} size={[17.46,.12,10.86]} color="#a38a69"/>
  <Box position={[0,-.12,0]} size={[17.4,.12,10.8]} color="#635950"/>
  <Box position={[0,.005,0]} size={[17,.03,10.4]} color="#454743"/>
  {[[-7,-4.9],[-3.7,-4.9],[2.9,-4.9],[7.7,-4.9],[-7,4.9],[0,4.9],[6.7,4.9]].map(([x,z],i)=><group key={i} position={[x,.03,z]}><Box position={[0,.55,0]} size={[.045,1.1,.045]} color="#766b5d"/><Box position={[.12,1.08,0]} size={[.27,.035,.04]} color="#766b5d"/><Box position={[.24,1.03,0]} size={[.1,.07,.08]} color="#e5cf99"/></group>)}
  {[[-7.8,-4.8],[-4.7,4.8],[1.8,4.8],[7.8,-1.5],[4.7,-4.8]].map(([x,z],i)=><group key={i} position={[x,.06,z]} rotation={[0,i%2?Math.PI/2:0,0]}><Box position={[0,.12,0]} size={[.62,.2,.3]} color={["#d3c3a6","#668a83","#bf694b","#ddd5c4","#b99a53"][i]}/><Box position={[0,.27,0]} size={[.32,.14,.27]} color="#aab7ad"/><Box position={[-.2,.06,.15]} size={[.12,.1,.05]} color="#292e2d"/><Box position={[.2,.06,.15]} size={[.12,.1,.05]} color="#292e2d"/></group>)}
  {[-4.95,-1.65,1.65,4.95].map((x)=><group key={x}>{[-3.1,0,3.1].map(z=><Box key={z} position={[x,.03,z]} size={[.045,.012,.65]} color="#d4c7a6"/>)}</group>)}
  {[-3.28,0,3.28].map(z=><group key={z}>{[-6.55,-3.27,0,3.27,6.55].map(x=><group key={x}>{[-.22,0,.22].map((n)=><Box key={n} position={[x+n,.035,z]} size={[.12,.012,.52]} color="#c8bfa9"/>)}</group>)}</group>)}
</group>}
