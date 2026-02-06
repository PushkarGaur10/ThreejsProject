import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import styles from '../../styles/Three/scene.module.css'
import WaveParticles from './Waveparticles';

const ParticleModel = ({ setLoading, scale }) => {
  const { scene } = useGLTF("/Three/flower.glb", true, (loader) => {
    loader.manager.onLoad = () => setLoading(false); 
  });
  const particlesRef = useRef();
 
  useEffect(() => {
    const particleGeometry = new THREE.BufferGeometry();
    const vertices = [];
    const colors = [];

    const colorStops = {
      left: new THREE.Color(0xFDA172),
      leftMiddle: new THREE.Color(0xFA8128), 
      middle: new THREE.Color(0xED7014),
      right: new THREE.Color(0x800020),
      red: new THREE.Color(0xFF0000),
      black: new THREE.Color(0x000000), 
    };

    const allVertices = [];
    let minX = Infinity;
    let maxX = -Infinity;

    scene.traverse((child) => {
      if (child.isMesh) {
        const positionAttribute = child.geometry.attributes.position;

        for (let i = 0; i < positionAttribute.count; i++) {
          const vertex = [
            positionAttribute.getX(i),
            positionAttribute.getY(i),
            positionAttribute.getZ(i),
          ];

          allVertices.push(vertex);

          if (vertex[0] < minX) minX = vertex[0];
          if (vertex[0] > maxX) maxX = vertex[0];
        }
      }
    });

    const particleCount = Math.floor(allVertices.length * 0.4);
    const selectedIndices = new Set();

    while (selectedIndices.size < particleCount) {
      const randomIndex = Math.floor(Math.random() * allVertices.length);
      selectedIndices.add(randomIndex);
    }

    selectedIndices.forEach((index) => {
      const vertex = allVertices[index];
      vertices.push(...vertex);

      const xPos = vertex[0];
      const t = (xPos - minX) / (maxX - minX); 

      let color;
      if (t > 0.85) {
        color = colorStops.black; 
      }
      else if (t > 0.65) {
        color = colorStops.right; 
      } else if (t > 0.55) {
        color = colorStops.red; 
      }else if (t > 0.35) {
        color = colorStops.middle;
      } else if (t > 0.20) {
        color = colorStops.leftMiddle; 
      } else {
        color = colorStops.left; 
      }

      colors.push(color.r, color.g, color.b); 
    });

    particleGeometry.setAttribute(
      'position',
      new THREE.Float32BufferAttribute(vertices, 3)
    );
    particleGeometry.setAttribute(
      'color',
      new THREE.Float32BufferAttribute(colors, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.015,
      vertexColors: true,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    particlesRef.current.add(particles);
  }, [scene]);

  return (
    <group
      ref={particlesRef}
      scale={[scale, scale, scale]} 
      position={[0, 0, 0]}
      rotation={[
        THREE.MathUtils.degToRad(-220), 
        THREE.MathUtils.degToRad(-90), 
        0,                             
      ]}
    />
  );
};

const ParticleViewer = ({ setLoading }) => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      if (window.matchMedia("(max-width: 768px)").matches) {
        setScale(0.75); 
      } else {
        setScale(1); 
      }
    };

    updateScale(); 
    window.addEventListener("resize", updateScale); 

    return () => {
      window.removeEventListener("resize", updateScale);
    };
  }, []);

  return (
    <>
    <Canvas camera={{ position: [0, 0, 4.5], fov: 75 }}> 
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={5} color='white' />

      <ParticleModel className={styles.rose} setLoading={setLoading} scale={scale}/>
      <WaveParticles radius={1.15 * scale} amplitude={0.007 * scale} speed={0.5} rotation={[0.5, 0, -Math.PI / 4]} />
      <WaveParticles radius={1.15 * scale} amplitude={0.007 * scale} speed={0.5} rotation={[0.5, 0, Math.PI / 4]} />
      <WaveParticles radius={1.15 * scale} amplitude={0.007 * scale} speed={0.5} rotation={[0.5, Math.PI / 2, 0]} />
      <WaveParticles radius={1.15 * scale} amplitude={0.007 * scale} speed={0.5} rotation={[Math.PI / 2, 0.5, 0]} />

      <OrbitControls enableZoom={false} />
    </Canvas>
    </>
  );
};

export default ParticleViewer;




