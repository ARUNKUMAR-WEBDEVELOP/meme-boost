import {useRef, useState } from "react";
import Header from "./Components/Header";
import Buttons from "./Components/Buttons";
import CreatorContent from "./Components/CreaterContent";
import SponsorContent from "./Components/SponsorContent";
import ReactDOM from "react-dom/client";
import { Canvas, useFrame } from "@react-three/fiber";


// 🔵 Animated 3D Sphere (SAFE FOR JSX)
function AnimatedSphere() {
const meshRef = useRef(null);


useFrame(() => {
if (meshRef.current) {
meshRef.current.rotation.y += 0.003;
meshRef.current.rotation.x += 0.002;
}
});


return (
<mesh ref={meshRef}>
<sphereGeometry args={[1.2, 64, 64]} />
<meshStandardMaterial color="#f1fce0" roughness={0.3} metalness={0.1} />
</mesh>
);
}


// 🌌 Fullscreen 3D Background Canvas
function Background3D() {
return (
<Canvas
camera={{ position: [0, 0, 4], fov: 10 }}
style={{ position: "absolute", inset: 0, zIndex: -1 }}
>
<ambientLight intensity={0.6} />
<directionalLight position={[5, 5, 5]} intensity={1.5} />
<AnimatedSphere />
</Canvas>
);
}
export default function App() {
  const [active, setActive] = useState(null);

  return (
    <div className="min-h-screen bg-gradient from-[#0f172a] via-[#020617] to-black text-white">
      <Background3D />
      <Header />
      
      <Buttons active={active} setActive={setActive} />

      <div className="max-w-6xl mx-auto mt-10 px-4">
        {active === "creator" && <CreatorContent />}
        {active === "sponsor" && <SponsorContent />}
      </div>
    </div>
  );
}
