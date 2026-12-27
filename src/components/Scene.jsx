import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'

function Barbell() {
  const assembly = useRef()
  useFrame(({ clock, pointer }, delta) => {
    if (!assembly.current) return
    const t = clock.elapsedTime
    assembly.current.rotation.y += (pointer.x * .35 - assembly.current.rotation.y) * Math.min(delta * 3, 1)
    assembly.current.rotation.z = -.35 + Math.sin(t * .45) * .06
    assembly.current.position.y = Math.sin(t * .8) * .12
  })
  return <group ref={assembly} rotation={[.35, 0, -.35]}>
    <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[.075,.075,5.7,24]} /><meshStandardMaterial color="#aab5a6" metalness={.9} roughness={.23} /></mesh>
    {[-1,1].map(side => <group key={side} position={[side * 1.85,0,0]}>
      {[0,.28,.55].map((offset,i) => <group key={i} position={[side * offset,0,0]} rotation={[0,0,Math.PI / 2]}>
        <mesh><cylinderGeometry args={[1.1-i*.12,1.1-i*.12,.23,48]} /><meshStandardMaterial color={i === 1 ? '#d7ff3f' : '#23291e'} metalness={.65} roughness={.3} /></mesh>
        <mesh rotation={[Math.PI / 2,0,0]} position={[0,.125,0]}><torusGeometry args={[.76-i*.1,.018,8,48]} /><meshStandardMaterial color="#d7ff3f" emissive="#d7ff3f" emissiveIntensity={.4} /></mesh>
      </group>)}
    </group>)}
  </group>
}

export default function Scene({ active }) {
  return <Canvas camera={{ position: [0,0,7.8], fov: 43 }} dpr={[1,1.5]} frameloop={active ? 'always' : 'never'} gl={{ alpha: true, antialias: true, powerPreference: 'low-power' }}>
    <ambientLight intensity={1.3} />
    <directionalLight position={[3,5,5]} intensity={4} color="#f2f5de" />
    <pointLight position={[-4,1,2]} intensity={25} color="#d7ff3f" />
    <pointLight position={[2,-3,2]} intensity={12} color="#a5bfff" />
    <Barbell />
  </Canvas>
}
