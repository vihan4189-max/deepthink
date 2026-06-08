import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function IcosahedronMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  const edgesRef = useRef<THREE.LineSegments>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
      meshRef.current.rotation.x += delta * 0.08;
    }
    if (edgesRef.current) {
      edgesRef.current.rotation.y += delta * 0.15;
      edgesRef.current.rotation.x += delta * 0.08;
    }
  });

  const geometry = new THREE.IcosahedronGeometry(1.2, 1);
  const edges = new THREE.EdgesGeometry(geometry);

  return (
    <>
      <mesh ref={meshRef} geometry={geometry}>
        <meshBasicMaterial color="#7c5cff" wireframe transparent opacity={0.15} />
      </mesh>
      <lineSegments ref={edgesRef} geometry={edges}>
        <lineBasicMaterial color="#7c5cff" transparent opacity={0.4} />
      </lineSegments>
    </>
  );
}

export default function WireframeIcosahedron() {
  return (
    <Canvas
      camera={{ position: [0, 0, 4], fov: 45 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <IcosahedronMesh />
    </Canvas>
  );
}
