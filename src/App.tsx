import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Journey from "./components/sections/Journey";
import About from "./components/sections/About";
import Navigation from "./components/layout/Navigation";
import SectionIndicator from "./components/layout/SectionIndicator";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Line, PerspectiveCamera } from "@react-three/drei";
import { gsap } from "gsap";
import Lenis from "lenis";
import * as THREE from "three";
import "./styles/globals.css";

type NodePosition = [number, number, number];

const NODE_POSITIONS: NodePosition[] = [
  [-2.1, 1.1, -0.4],
  [2.0, 1.25, -0.7],
  [-2.3, -1.15, -0.3],
  [2.2, -1.05, -0.5],
  [0.2, 2.0, -1.0],
  [0.1, -2.0, -0.8],
];

function KnowledgeCore() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    meshRef.current.rotation.x += delta * 0.045;
    meshRef.current.rotation.y += delta * 0.07;

    const targetX = state.pointer.y * 0.08;
    const targetY = state.pointer.x * 0.12;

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
        opacity={0.62}
        roughness={0.4}
      />
    </mesh>
  );
}

function KnowledgeNodes() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;

    const targetX = state.pointer.y * 0.06;
    const targetY = state.pointer.x * 0.08;

    groupRef.current.rotation.x +=
      (targetX - groupRef.current.rotation.x) * 0.015;

    groupRef.current.rotation.y +=
      (targetY - groupRef.current.rotation.y) * 0.015;
  });

  return (
    <group ref={groupRef}>
      {NODE_POSITIONS.map((position, index) => (
        <Float
          key={index}
          speed={0.35 + index * 0.04}
          rotationIntensity={0.12}
          floatIntensity={0.25}
        >
          <mesh position={position}>
            <sphereGeometry args={[0.045, 12, 12]} />

            <meshStandardMaterial
              color="#f3f0e8"
              emissive="#d9a441"
              emissiveIntensity={0.55}
            />
          </mesh>
        </Float>
      ))}

      <Line
        points={[
          NODE_POSITIONS[0],
          NODE_POSITIONS[4],
          NODE_POSITIONS[1],
          NODE_POSITIONS[3],
          NODE_POSITIONS[5],
          NODE_POSITIONS[2],
          NODE_POSITIONS[0],
        ]}
        color="#d9a441"
        transparent
        opacity={0.18}
        lineWidth={0.5}
      />

      <Line
        points={[
          NODE_POSITIONS[2],
          NODE_POSITIONS[4],
          NODE_POSITIONS[1],
        ]}
        color="#f3f0e8"
        transparent
        opacity={0.08}
        lineWidth={0.35}
      />
    </group>
  );
}

function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 420;
    const data = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      data[i * 3] = (Math.random() - 0.5) * 12;
      data[i * 3 + 1] = (Math.random() - 0.5) * 8;
      data[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }

    return data;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;

    pointsRef.current.rotation.y =
      state.clock.elapsedTime * 0.008;

    pointsRef.current.rotation.x =
      state.pointer.y * 0.025;

    pointsRef.current.rotation.z =
      state.pointer.x * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>

      <pointsMaterial
        color="#f3f0e8"
        size={0.016}
        transparent
        opacity={0.3}
        sizeAttenuation
      />
    </points>
  );
}

function KnowledgeField() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;

    const targetX = state.pointer.y * 0.08;
    const targetY = state.pointer.x * 0.12;

    groupRef.current.rotation.x +=
      (targetX - groupRef.current.rotation.x) * 0.018;

    groupRef.current.rotation.y +=
      (targetY - groupRef.current.rotation.y) * 0.018;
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
      frameloop="always"
    >
      <PerspectiveCamera
        makeDefault
        position={[0, 0, 7]}
      />

      <ambientLight intensity={0.28} />

      <pointLight
        position={[3, 2, 4]}
        intensity={11}
        distance={8}
        color="#d9a441"
      />

      <pointLight
        position={[-3, -2, 2]}
        intensity={4}
        distance={7}
        color="#f3f0e8"
      />

      <KnowledgeField />
    </Canvas>
  );
}

function App() {
  const heroContentRef = useRef<HTMLDivElement>(null);
  const heroMetaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.075,
      smoothWheel: true,
      syncTouch: true,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from(".eyebrow", {
          opacity: 0,
          y: 20,
          duration: 0.8,
        })
        .from(
          ".hero-name-line",
          {
            opacity: 0,
            y: 80,
            duration: 1.1,
            stagger: 0.12,
          },
          "-=0.45",
        )
        .from(
          ".descriptor",
          {
            opacity: 0,
            y: 20,
            duration: 0.7,
          },
          "-=0.55",
        )
        .from(
          ".hero-button",
          {
            opacity: 0,
            y: 15,
            duration: 0.65,
          },
          "-=0.35",
        )
        .from(
          heroMetaRef.current,
          {
            opacity: 0,
            duration: 0.7,
          },
          "-=0.2",
        );
    });

    return () => {
      context.revert();
      lenis.destroy();
    };
  }, []);

  return (
    <div className="site">
      <Navigation />

      <main id="top">
        <section
          className="hero"
          aria-label="Sourav Chouhan portfolio introduction"
        >
          <div
            className="hero-scene"
            aria-hidden="true"
          >
            <HeroScene />
          </div>

          <div
            ref={heroContentRef}
            className="hero-content"
          >
            <p className="eyebrow">
              HELLO, I'M
            </p>

            <h1 className="hero-name">
              <span className="hero-name-line">
                SOURAV
              </span>

              <span className="hero-name-line">
                CHOUHAN
              </span>
            </h1>

            <p className="descriptor">
              Educator · Technologist · Creator
            </p>

            <a
              className="hero-button"
              href="#about"
            >
              <span>EXPLORE</span>
              <span aria-hidden="true">
                ↘
              </span>
            </a>
          </div>

          <div
          ref={heroMetaRef}
          className="hero-footer"
          >
           <span>SCROLL TO EXPLORE</span>
          </div>

           <SectionIndicator />
        </section>

        <About />

        <Journey />

        <Experience />

        <Skills />

        <section
          id="work"
          className="placeholder-section"
        >
          <span>05</span>
          <h2>WORK</h2>
        </section>

        <section
          id="achievements"
          className="placeholder-section"
        >
          <span>06</span>
          <h2>ACHIEVEMENTS</h2>
        </section>

        <section
          id="gallery"
          className="placeholder-section"
        >
        <span>07</span>
          <h2>GALLERY</h2>
        </section>

        <section
          id="resume"
          className="placeholder-section"
        >
          <span>08</span>
          <h2>RESUME</h2>
        </section>

        <section
          id="contact"
          className="placeholder-section"
        >
          <span>09</span>
          <h2>CONTACT</h2>
        </section>
      </main>
    </div>
  );
}

export default App;