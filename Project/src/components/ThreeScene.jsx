import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import logo from "../assets/shop.jpg"; // ✅ Make sure this file exists!

const ThreeScene = () => {
  const mountRef = useRef(null);

  useEffect(() => {
    // 1️⃣ Setup scene
    const scene = new THREE.Scene();

    // 2️⃣ Setup camera
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    // 3️⃣ Setup renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(
      mountRef.current.clientWidth,
      mountRef.current.clientHeight
    );
    renderer.setClearColor(0x000000);
    mountRef.current.appendChild(renderer.domElement);

    // 4️⃣ Load texture
    const loader = new THREE.TextureLoader();
    loader.load(
      logo, // ✅ use imported path
      (baseTexture) => {
        baseTexture.colorSpace = THREE.SRGBColorSpace;

        // 5️⃣ Function to create face texture with text
        const createTexturedFace = (text) => {
          const canvas = document.createElement("canvas");
          const context = canvas.getContext("2d");
          canvas.width = 512;
          canvas.height = 512;

          // draw background texture
          if (baseTexture.image) {
            context.drawImage(baseTexture.image, 0, 0, 512, 512);
          } else {
            context.fillStyle = "#333";
            context.fillRect(0, 0, 512, 512);
          }

          // semi-transparent overlay
          context.fillStyle = "rgba(0,0,0,0.3)";
          context.fillRect(0, 0, canvas.width, canvas.height);

          // add text
          context.fillStyle = "white";
          context.font = "bold 48px Arial";
          context.textAlign = "center";
          context.textBaseline = "middle";
          context.fillText(text, canvas.width / 2, canvas.height / 2);

          const texture = new THREE.CanvasTexture(canvas);
          return new THREE.MeshBasicMaterial({ map: texture });
        };

        // 6️⃣ Create cube with same text on all faces
        const materials = Array(6)
          .fill(null)
          .map(() => createTexturedFace("Ajay Yadav"));

        const geometry = new THREE.BoxGeometry(2, 2, 2);
        const cube = new THREE.Mesh(geometry, materials);
        scene.add(cube);

        // 7️⃣ Light and animation
        const light = new THREE.PointLight(0xffffff, 1);
        light.position.set(5, 5, 5);
        scene.add(light);

        const animate = () => {
          requestAnimationFrame(animate);
          cube.rotation.x += 0.01;
          cube.rotation.y += 0.01;
          renderer.render(scene, camera);
        };
        animate();
      },
      undefined,
      (error) => console.error("Texture failed to load:", error)
    );

    // cleanup
    return () => {
      mountRef.current.removeChild(renderer.domElement);
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{ width: "100%", height: "100vh", background: "#000" }}
    />
  );
};

export default ThreeScene;
