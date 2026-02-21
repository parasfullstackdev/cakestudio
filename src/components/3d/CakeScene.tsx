import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment, ContactShadows, PresentationControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

// A single tier of the cake
const CakeTier = ({ radius, height, y, color }: { radius: number, height: number, y: number, color: string }) => {
  return (
    <mesh position={[0, y, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[radius, radius, height, 32]} />
      <meshStandardMaterial color={color} roughness={0.6} metalness={0.2} />
    </mesh>
  );
};

// Icing drips around a tier
const IcingDrips = ({ radius, height, y, color, dripsCount = 12 }: { radius: number, height: number, y: number, color: string, dripsCount?: number }) => {
  return (
    <group position={[0, y + height / 2, 0]}>
      {/* Top covering of icing */}
      <mesh castShadow receiveShadow position={[0, 0.02, 0]}>
        <cylinderGeometry args={[radius + 0.05, radius + 0.05, 0.04, 32]} />
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Drips down the side */}
      {Array.from({ length: dripsCount }).map((_, i) => {
        const angle = (i / dripsCount) * Math.PI * 2;
        const dripRadius = 0.1 + Math.random() * 0.1;
        const dripLength = 0.2 + Math.random() * 0.6;
        
        return (
          <mesh 
            key={i} 
            castShadow 
            receiveShadow 
            position={[
              (radius + 0.05) * Math.cos(angle),
              -dripLength / 2 + 0.02,
              (radius + 0.05) * Math.sin(angle)
            ]}
          >
            <capsuleGeometry args={[dripRadius, dripRadius, dripLength, 8, 8]} />
            <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
          </mesh>
        );
      })}
    </group>
  );
};

const Cherry = ({ position }: { position: [number, number, number] }) => {
  return (
    <mesh position={position} castShadow receiveShadow>
      <sphereGeometry args={[0.2, 16, 16]} />
      <meshStandardMaterial color="#FF4D4D" roughness={0.3} metalness={0.1} />
    </mesh>
  );
};

const RotatingCake = () => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2; // Slow rotation
      // Add a slight wobble
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
      groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.5) * 0.05;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.1} floatIntensity={0.5}>
      <group ref={groupRef} position={[0, -1, 0]}>
        {/* Cake Stand */}
        <mesh position={[0, -0.2, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[2.5, 2.2, 0.4, 32]} />
          <meshStandardMaterial color="#FFF6E5" roughness={0.2} metalness={0.1} />
        </mesh>
        <mesh position={[0, -0.8, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[0.8, 1.2, 1.2, 32]} />
          <meshStandardMaterial color="#FFF6E5" roughness={0.2} metalness={0.1} />
        </mesh>

        {/* Bottom Tier */}
        <CakeTier radius={2} height={1.5} y={0.75} color="#FFAFF0" />
        <IcingDrips radius={2} height={1.5} y={0.75} color="#FFF8F2" dripsCount={10} />

        {/* Middle Tier */}
        <CakeTier radius={1.5} height={1.2} y={2.1} color="#FFAFF0" />
        <IcingDrips radius={1.5} height={1.2} y={2.1} color="#FFF8F2" dripsCount={8} />

        {/* Top Tier */}
        <CakeTier radius={1} height={1} y={3.2} color="#FFAFF0" />
        <IcingDrips radius={1} height={1} y={3.2} color="#FFF8F2" dripsCount={6} />

        {/* Decor on top */}
        <Cherry position={[0, 3.9, 0]} />
        <Cherry position={[0.4, 3.8, 0.4]} />
        <Cherry position={[-0.4, 3.8, -0.3]} />
        <Cherry position={[0.2, 3.8, -0.5]} />
      </group>
    </Float>
  );
};

export const CakeScene: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none opacity-90">
      <Canvas shadows dpr={1} camera={{ position: [-5, 4, 8], fov: 45 }} gl={{ antialias: false, powerPreference: "high-performance" }}>
        <color attach="background" args={['#4A2B23']} />
        
        {/* Soft elegant lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight 
          position={[10, 10, 5]} 
          intensity={1.5} 
          castShadow 
          shadow-mapSize={[256, 256]}
        >
          <orthographicCamera attach="shadow-camera" args={[-10, 10, 10, -10]} />
        </directionalLight>
        
        <PresentationControls 
          global 
          rotation={[0.1, -0.2, 0]} 
          polar={[-0.4, 0.2]} 
          azimuth={[-1, 0.75]} 
        >
          <RotatingCake />
          {/* Magical floating bakery dust */}
          <Sparkles count={100} scale={10} size={4} speed={0.4} opacity={0.5} color="#FFD700" />
          <Sparkles count={50} scale={8} size={6} speed={0.2} opacity={0.3} color="#FFAFF0" />
        </PresentationControls>

        <ContactShadows position={[0, -2.5, 0]} opacity={0.5} scale={20} blur={1.5} far={4} frames={1} resolution={128} />
        <Environment preset="city" resolution={64} />
      </Canvas>
      {/* Soft gradient overlay for text readability and vibe */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent to-bakery-brown/50 mix-blend-multiply pointer-events-none"></div>
    </div>
  );
};
