"use client";
import FachadaGrafitada from "./FachadaGrafitada";

/** Pequenos espaços culturais integrados aos quarteirões, sem dados fictícios de eventos. */
const Bloco = ({position,size,color,rotation}:{position:[number,number,number];size:[number,number,number];color:string;rotation?:[number,number,number]}) => <mesh position={position} rotation={rotation} castShadow receiveShadow><boxGeometry args={size}/><meshStandardMaterial color={color} roughness={0.9}/></mesh>;

function Grafite({position=[0,0,0]}:{position?:[number,number,number]}) {
 return <group position={position}>
  <FachadaGrafitada position={[0,.48,0]} largura={1.9} altura={.86} profundidade={.09} cor="#d8bc91" seed={19}/>
  <Bloco position={[-.66,.48,.055]} size={[.34,.36,.02]} color="#d66b49" rotation={[0,0,-.2]}/>
  <Bloco position={[-.25,.5,.058]} size={[.4,.43,.02]} color="#498882" rotation={[0,0,.15]}/>
  <Bloco position={[.2,.49,.06]} size={[.37,.38,.02]} color="#d4a248" rotation={[0,0,-.16]}/>
  <Bloco position={[.6,.49,.058]} size={[.3,.45,.02]} color="#8c698c" rotation={[0,0,.14]}/>
  <Bloco position={[0,.31,.074]} size={[1.45,.035,.015]} color="#343d3c" rotation={[0,0,.11]}/>
  <Bloco position={[0,.69,.074]} size={[1.55,.035,.015]} color="#f2d7a8" rotation={[0,0,-.07]}/>
 </group>;
}
function Pessoa({position,color}:{position:[number,number,number];color:string}) {
 return <group position={position}><mesh position={[0,.38,0]} castShadow><sphereGeometry args={[.085,8,6]}/><meshStandardMaterial color="#875b43"/></mesh><Bloco position={[0,.23,0]} size={[.15,.22,.1]} color={color}/><Bloco position={[-.04,.07,0]} size={[.055,.15,.07]} color="#303b3e"/><Bloco position={[.04,.07,0]} size={[.055,.15,.07]} color="#303b3e"/></group>;
}
function Skate() {return <group>
 <Bloco position={[0,.2,0]} size={[2.55,.08,2.55]} color="#c8bba1"/>
 <Grafite position={[0,.23,-1.08]}/>
 <Bloco position={[.48,.28,.25]} size={[.92,.16,.65]} color="#9e9990" rotation={[0,0,-.16]}/>
 <Bloco position={[.48,.39,.25]} size={[.93,.035,.65]} color="#ddd2b9" rotation={[0,0,-.16]}/>
 <Bloco position={[-.63,.32,.47]} size={[.7,.12,.24]} color="#b5aaa0"/>
 <Bloco position={[-.28,.29,-.03]} size={[.43,.045,.14]} color="#c45e3c" rotation={[0,.45,0]}/>
 {[-.14,.14].map(x=><mesh key={x} position={[-.28+x,.27,-.03]} rotation={[Math.PI/2,0,0]}><cylinderGeometry args={[.035,.035,.19,8]}/><meshStandardMaterial color="#3d4240"/></mesh>)}
 <Pessoa position={[-.74,.25,-.38]} color="#d5a137"/><Pessoa position={[.92,.25,.76]} color="#668878"/>
 </group>}
function Basquete(){return <group>
 <Bloco position={[0,.2,0]} size={[2.55,.08,2.55]} color="#b9af9e"/>
 <Bloco position={[0,.25,0]} size={[2.15,.025,1.55]} color="#b46f4d"/>
 {[[-1,0],[1,0]].map(([x,z])=><Bloco key={x} position={[x,.27,z]} size={[.025,.015,1.5]} color="#eddfc3"/>)}
 {[-.7,.7].map(z=><Bloco key={z} position={[0,.27,z]} size={[2,.015,.025]} color="#eddfc3"/>)}
 <Bloco position={[0,.27,0]} size={[.025,.015,1.4]} color="#eddfc3"/>
 <mesh position={[0,.28,0]} rotation={[-Math.PI/2,0,0]}><ringGeometry args={[.22,.24,24]}/><meshStandardMaterial color="#eddfc3"/></mesh>
 <Bloco position={[-1.12,.73,0]} size={[.06,.94,.06]} color="#55524d"/>
 <Bloco position={[-.99,1.13,0]} size={[.08,.36,.5]} color="#eee0c9"/>
 <mesh position={[-.84,1.03,0]} rotation={[Math.PI/2,0,Math.PI/2]}><torusGeometry args={[.13,.018,6,20]}/><meshStandardMaterial color="#d65b36"/></mesh>
 <mesh position={[.25,.37,.19]} castShadow><sphereGeometry args={[.12,12,8]}/><meshStandardMaterial color="#d16d31"/></mesh>
 <Pessoa position={[.75,.27,-.35]} color="#ddc25d"/><Pessoa position={[-.35,.27,.42]} color="#56847c"/>
 </group>}
function DJ(){return <group>
 <Bloco position={[0,.2,0]} size={[2.55,.08,2.55]} color="#bbb39e"/>
 <Grafite position={[0,.24,-1.05]}/>
 <Bloco position={[0,.3,-.55]} size={[1.55,.18,.65]} color="#78685c"/>
 <Bloco position={[0,.55,-.56]} size={[1.1,.4,.35]} color="#38403c"/>
 {[-.33,.33].map(x=><group key={x}><mesh position={[x,.765,-.56]} rotation={[-Math.PI/2,0,0]}><cylinderGeometry args={[.15,.15,.025,16]}/><meshStandardMaterial color="#151b1a"/></mesh><mesh position={[x,.783,-.56]} rotation={[-Math.PI/2,0,0]}><circleGeometry args={[.045,12]}/><meshStandardMaterial color="#ddae54"/></mesh></group>)}
 <Bloco position={[-.85,.56,-.65]} size={[.3,.55,.3]} color="#2c3030"/><Bloco position={[.85,.56,-.65]} size={[.3,.55,.3]} color="#2c3030"/>
 <Pessoa position={[0,.38,-.87]} color="#d7ae48"/><Pessoa position={[-.6,.25,.55]} color="#8c6b83"/><Pessoa position={[.5,.25,.52]} color="#5a8980"/>
 <Bloco position={[-.9,.31,.85]} size={[.48,.1,.18]} color="#806653"/><Bloco position={[.9,.31,.85]} size={[.48,.1,.18]} color="#806653"/>
 </group>}
export default function Cultura({tipo}:{tipo:"skate"|"basquete"|"dj"}) {return tipo==="skate"?<Skate/>:tipo==="basquete"?<Basquete/>:<DJ/>}
