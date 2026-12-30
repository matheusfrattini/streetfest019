"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei";
import { useRef } from "react";
import { ACESFilmicToneMapping, MathUtils, OrthographicCamera as CameraType, Vector3 } from "three";
import { Quarteirao, Ruas } from "./scene/Quarteirao";
import PlacaRua from "./scene/PlacaRua";

function Camera({selecionado,reduzir}:{selecionado:number|null;reduzir:boolean}) {
  const {size}=useThree(); const ref=useRef<CameraType>(null); const alvo=useRef(new Vector3());
  const zoom=Math.min(size.width/20,size.height/13.8);
  useFrame((state,dt)=>{if(!ref.current)return; const x=selecionado===null?0:((selecionado-1)%5-2)*3.3; const z=selecionado===null?0:(Math.floor((selecionado-1)/5)-1)*3.3; const t=reduzir?1:1-Math.exp(-3*dt); alvo.current.lerp(new Vector3(x,0,z),t); const px=reduzir?0:state.pointer.x*.35; ref.current.position.lerp(new Vector3(19+x+px,20,22+z),t); ref.current.lookAt(alvo.current); ref.current.zoom=MathUtils.lerp(ref.current.zoom,zoom*(selecionado===null?1:(size.width<600?2.05:1.7)),t);ref.current.updateProjectionMatrix();});
  return <OrthographicCamera ref={ref} makeDefault position={[19,20,22]} zoom={zoom} near={.1} far={100}/>;
}
export default function Cidade3D({ativo,selecionado,aoApontar,aoEscolher,reduzir}: {ativo:number|null;selecionado:number|null;aoApontar:(n:number)=>void;aoEscolher:(n:number)=>void;reduzir:boolean}) {
 return <Canvas shadows dpr={[1,1.5]} gl={{antialias:true,powerPreference:"low-power",toneMapping:ACESFilmicToneMapping}}>
  <Camera selecionado={selecionado} reduzir={reduzir}/><color attach="background" args={["#202a2d"]}/>
  <hemisphereLight args={["#fff0d4","#716c60",2]}/><directionalLight position={[-8,18,12]} intensity={2.7} color="#ffdbb0" castShadow shadow-mapSize={[1024,1024]} shadow-camera-left={-13} shadow-camera-right={13} shadow-camera-top={13} shadow-camera-bottom={-13}/>
  <Ruas/><PlacaRua/>{Array.from({length:15},(_,i)=><Quarteirao key={i} numero={i+1} ativo={ativo===i+1} aoApontar={aoApontar} aoEscolher={aoEscolher} reduzir={reduzir}/>)}
 </Canvas>;
}
