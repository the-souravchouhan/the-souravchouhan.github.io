import { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import "./styles/globals.css";

function KnowledgeCore() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.x += delta * 0.12;
    meshRef.current.rotation.y += delta * 0.18;

    const targetX = state.pointer.y * 0.15;
    const targetY = state.pointer.x * 0.2;

    meshRef.current.rotation.x +=
      (targetX - meshRef.current.rotation.x) * 0.01;

    meshRef.current.rotation.y +=
      (targetY - meshRef.current.rotation.y) * 0.01;
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1.35, 2]} />
      <meshStandardMaterial
        color="#d9a441"
        wireframe
        transparent
        opacity={0.72}
        roughness={0.4}
      />
    </mesh>
  );
}

function KnowledgeNodes() {
  const nodes = [
    [-2.1, 1.1, -0.4],
    [2.0, 1.25, -0.7],
    [-2.3, -1.15, -0.3],
    [2.2, -1.05, -0.5],
    [0.2, 2.0, -1.0],
    [0.1, -2.0, -0.8],
  ] as [number, number, number][];

  return (
    <>
      {nodes.map((position, index) => (
        <Float
          key={index}
          speed={0.6 + index * 0.05}
          rotationIntensity={0.2}
          floatIntensity={0.35}
        >
          <mesh position={position}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshStandardMaterial
              color="#f3f0e8"
              emissive="#d9a441"
              emissiveIntensity={0.7}
            />
          </mesh>
        </Float>
      ))}

      <Line
        points={[
          nodes[0],
          nodes[4],
          nodes[1],
          nodes[3],
          nodes[5],
          nodes[2],
          nodes[0],
        ]}
        color="#d9a441"
        transparent
        opacity={0.22}
        lineWidth={0.6}
      />

      <Line
        points={[
          nodes[2],
          nodes[4],
          nodes[1],
        ]}
        color="#f3f0e8"
        transparent
        opacity={0.12}
        lineWidth={0.4}
      />
    </>
  );
}

function ParticleField() {
  const count = 500;

  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 12;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
  }

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#f3f0e8"
        size={0.018}
        transparent
        opacity={0.35}
        sizeAttenuation
      />
    </points>
  );
}

function KnowledgeField() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;

    const targetX = state.pointer.y * 0.12;
    const targetY = state.pointer.x * 0.18;

    groupRef.current.rotation.x +=
      (targetX - groupRef.current.rotation.x) * 0.02;

    groupRef.current.rotation.y +=
      (targetY - groupRef.current.rotation.y) * 0.02;
  });

  return (
    <group ref={groupRef}>
      <KnowledgeCore />
      <KnowledgeNodes />
      <ParticleField />
    </group>
  );
}

function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
      }}
    >
      <PerspectiveCamera makeDefault position={[0, 0, 7]} />

      <ambientLight intensity={0.35} />

      <pointLight
        position={[3, 2, 4]}
        intensity={14}
        distance={8}
        color="#d9a441"
      />

      <pointLight
        position={[-3, -2, 2]}
        intensity={5}
        distance={7}
        color="#f3f0e8"
      />

      <KnowledgeField />
    </Canvas>
  );
}

function App() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="site">
      <header className="navigation">
        <a className="brand" href="#top">
          SC
        </a>

        <nav>
          <a href="#about">ABOUT</a>
          <a href="#work">WORK</a>
          <a href="#journey">JOURNEY</a>
          <a href="#contact">CONTACT</a>
        </nav>
      </header>

      <main id="top">
        <section
          ref={heroRef}
          className="hero"
          aria-label="Sourav Chouhan portfolio introduction"
        >
          <div className="hero-scene" aria-hidden="true">
            <HeroScene />
          </div>

          <div className="hero-content">
            <p className="eyebrow">HELLO, I'M</p>

            <h1>
              SOURAV
              <br />
              <span>CHOUHAN</span>
            </h1>

            <p className="descriptor">
              Educator · Technologist · Creator
            </p>

            <a className="hero-button" href="#about">
              <span>EXPLORE</span>
              <span aria-hidden="true">↘</span>
            </a>
          </div>

          <div className="hero-footer">
            <span>SCROLL TO EXPLORE</span>
            <span>01 / 09</span>
          </div>
        </section>

        <section id="about" className="placeholder-section">
          <span>01</span>
          <h2>ABOUT</h2>
        </section>

        <section id="work" className="placeholder-section">
          <span>02</span>
          <h2>WORK</h2>
        </section>

        <section id="journey" className="placeholder-section">
          <span>03</span>
          <h2>JOURNEY</h2>
        </section>

        <section id="contact" className="placeholder-section">
          <span>09</span>
          <h2>CONTACT</h2>
        </section>
      </main>
    </div>
  );
}

export default App;