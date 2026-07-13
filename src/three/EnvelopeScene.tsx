import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, PresentationControls, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

const Envelope = ({ isOpened }: { isOpened: boolean }) => {
  const group = useRef<THREE.Group>(null);
  const flapGroup = useRef<THREE.Group>(null);
  const paperRef = useRef<THREE.Mesh>(null);
  const envelopeRef = useRef<THREE.Group>(null);
  
  const flapShape = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-2, 0);
    shape.lineTo(2, 0);
    shape.lineTo(0, -1.5);
    shape.lineTo(-2, 0);
    return shape;
  }, []);

  useFrame((state, delta) => {
    if (isOpened) {
      // 1. Open flap (rotate backward)
      if (flapGroup.current) {
        flapGroup.current.rotation.x = THREE.MathUtils.lerp(flapGroup.current.rotation.x, -Math.PI, delta * 3);
      }
      
      // 2. Paper slides up and towards camera
      if (paperRef.current && flapGroup.current && flapGroup.current.rotation.x < -1.5) {
        // Slide up first
        if (paperRef.current.position.y < 2) {
          paperRef.current.position.y = THREE.MathUtils.lerp(paperRef.current.position.y, 2.5, delta * 4);
        } else {
          // Then move towards camera and scale up to fill screen
          paperRef.current.position.z = THREE.MathUtils.lerp(paperRef.current.position.z, 6, delta * 3);
          paperRef.current.scale.setScalar(THREE.MathUtils.lerp(paperRef.current.scale.x, 15, delta * 3));
        }
      }
      
      // 3. Envelope body falls away slightly
      if (envelopeRef.current && flapGroup.current && flapGroup.current.rotation.x < -1.5) {
        envelopeRef.current.position.y = THREE.MathUtils.lerp(envelopeRef.current.position.y, -5, delta * 1.5);
        envelopeRef.current.rotation.x = THREE.MathUtils.lerp(envelopeRef.current.rotation.x, 0.5, delta * 1.5);
      }
    } else {
      // Idle animation
      if (group.current) {
        group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      }
    }
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <group ref={envelopeRef}>
          {/* Back of envelope */}
          <mesh position={[0, 0, -0.02]} receiveShadow>
            <boxGeometry args={[4, 2.5, 0.01]} />
            <meshStandardMaterial color="#e5d0ab" roughness={0.8} />
          </mesh>
          
          {/* Paper inside */}
          <mesh ref={paperRef} position={[0, 0, 0]} castShadow>
            <boxGeometry args={[3.8, 2.3, 0.01]} />
            <meshStandardMaterial color="#fffdf8" roughness={0.9} />
          </mesh>

          {/* Front of envelope */}
          <mesh position={[0, -0.25, 0.02]} castShadow receiveShadow>
            <boxGeometry args={[4, 2, 0.01]} />
            <meshStandardMaterial color="#f7ede2" roughness={0.7} />
          </mesh>
          
          {/* Flap Group (hinged at the top of the back face) */}
          {/* Position y=1.25 is top edge of the 2.5h envelope */}
          <group ref={flapGroup} position={[0, 1.25, -0.02]}>
            {/* The flap triangle */}
            <mesh position={[0, 0, 0.05]} castShadow>
               <shapeGeometry args={[flapShape]} />
               <meshStandardMaterial color="#f6bd60" side={THREE.DoubleSide} roughness={0.6} />
            </mesh>
            {/* Heart Seal - attached to the flap */}
            <mesh position={[0, -1.4, 0.06]} scale={0.3}>
              <torusGeometry args={[1, 0.3, 16, 32]} />
              <meshStandardMaterial color="#f28482" />
            </mesh>
          </group>
        </group>
      </Float>
    </group>
  );
};

interface EnvelopeSceneProps {
  isOpened: boolean;
}

export const EnvelopeScene = ({ isOpened }: EnvelopeSceneProps) => {
  return (
    <Canvas shadows camera={{ position: [0, 0, 8], fov: 40 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 10]} intensity={1} castShadow shadow-mapSize={[1024, 1024]} />
      <Environment preset="city" />
      
      <PresentationControls
        global
        rotation={[0.13, 0.1, 0]}
        polar={[-0.4, 0.2]}
        azimuth={[-1, 0.75]}
        snap={true}
      >
        <Envelope isOpened={isOpened} />
      </PresentationControls>
      
      <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2.5} far={4} />
    </Canvas>
  );
};
