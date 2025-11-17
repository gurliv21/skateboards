import React from 'react'
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, OrbitControls } from "@react-three/drei";
import Skateboard from "../../components/Skateboard";
function Three() {
    const deckTextureURL ='/skateboard/Deck.webp'
  const wheelTextureURL ='/skateboard/Deck.webp'
  const truckColor='/skateboard/Deck.webp'
  const boltColor='/skateboard/Deck.webp'

  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <Canvas>
        <ambientLight intensity={0.5} />
        <directionalLight position={[2, 2, 2]} />


            <Environment files={"/hdr/warehouse-256.hdr"}/>
            <Skateboard scale={2.5} 
            wheelTextureURLs={[wheelTextureURL]}
              wheelTextureURL={wheelTextureURL}
              deckTextureURLs={[deckTextureURL]}
              deckTextureURL={deckTextureURL}
              truckColor={truckColor}
              boltColor={boltColor}
              constantWheelSpin />
            {/* <ContactShadows opacity={0.6} position={[-0.2,-0.3,0]}/> */}


        <OrbitControls 
  enableZoom={false}
  enablePan={false}
  maxPolarAngle={Math.PI / 2} // lock camera above ground
/>
      </Canvas>
    </div>
  )
}

export default Three
