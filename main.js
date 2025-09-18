import * as THREE from "three";
import gsap from "gsap";
import { RGBELoader } from "three/examples/jsm/loaders/RGBELoader.js";

// Initialize Scene, Camera, and Renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  25,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);
camera.position.z = 9;

const canvas = document.querySelector("canvas");
const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Load HDRI Environment
const loadHDRI = () => {
  const rgbeLoader = new RGBELoader();
  rgbeLoader.load(
    "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/1k/moonlit_golf_1k.hdr",
    (texture) => {
      texture.mapping = THREE.EquirectangularReflectionMapping;
      scene.environment = texture;
    }
  );
};

// Load Textures
const textureLoader = new THREE.TextureLoader();
const textures = [
  "./public/csilla/color.png",
  "./public/earth/map.jpg",
  "./public/venus/map.jpg",
  "./public/volcanic/color.png",
];

// Create Big Sphere (Stars Background)
const createBigSphere = () => {
  const bigSphereGeometry = new THREE.SphereGeometry(50, 64, 64);
  const starsTexture = textureLoader.load("./public/stars.jpg");
  starsTexture.colorSpace = THREE.SRGBColorSpace;
  const bigSphereMaterial = new THREE.MeshBasicMaterial({
    map: starsTexture,
    side: THREE.BackSide,
    transparent: true,
    opacity: 0.25,
  });
  const bigSphere = new THREE.Mesh(bigSphereGeometry, bigSphereMaterial);
  scene.add(bigSphere);
};

// Create Spheres Group
const createSpheresGroup = () => {
  const spheresGroup = new THREE.Group();
  const radius = 1.3;
  const segments = 64;

  textures.forEach((texturePath, i) => {
    const geometry = new THREE.SphereGeometry(radius, segments, segments);
    const texture = textureLoader.load(texturePath);
    texture.colorSpace = THREE.SRGBColorSpace;
    const material = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.7,
      metalness: 0.3,
    });
    const sphere = new THREE.Mesh(geometry, material);

    const angle = (i / textures.length) * Math.PI * 2;
    sphere.position.x = Math.cos(angle) * 4.5;
    sphere.position.z = Math.sin(angle) * 4.5;
    spheresGroup.add(sphere);
  });

  spheresGroup.rotation.x = 0.1;
  spheresGroup.position.y = -0.8;
  scene.add(spheresGroup);

  return spheresGroup;
};

// Handle Window Resize
const handleResize = () => {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  camera.updateProjectionMatrix();
};

// Handle Scroll Animation
const handleScroll = (event, spheresGroup, headings) => {
  const currentTime = Date.now();
  if (currentTime - lastScrollTime >= 2000) {
    lastScrollTime = currentTime;
    const direction = event.deltaY > 0 ? "down" : "up";
    scrollCount =
      direction === "down" ? (scrollCount + 1) % 4 : (scrollCount - 1 + 4) % 4;

    gsap.to(headings, {
      duration: 1,
      y: direction === "down" ? `-=${100}%` : `+=${100}%`,
      ease: "power2.inOut",
    });

    gsap.to(spheresGroup.rotation, {
      duration: 1,
      y: `-=${(Math.PI / 2) * (direction === "down" ? 1 : -1)}`,
      ease: "power2.inOut",
    });

    if (scrollCount === 0) {
      gsap.to(headings, {
        duration: 1,
        y: `0`,
        ease: "power2.inOut",
      });
    } else if (scrollCount === 3 && direction === "up") {
      gsap.to(headings, {
        duration: 1,
        y: `-=${300}%`,
        ease: "power2.inOut",
      });
    }
  }
};

// Handle Mouse Swipe
const handleSwipe = (event, spheresGroup, headings) => {
  const deltaX = event.clientX - startX;
  if (Math.abs(deltaX) > 50) {
    isSwiping = false;
    const direction = deltaX > 0 ? "right" : "left";
    scrollCount =
      direction === "right" ? (scrollCount - 1 + 4) % 4 : (scrollCount + 1) % 4;

    gsap.to(spheresGroup.rotation, {
      duration: 1,
      y: `-=${(Math.PI / 2) * (direction === "right" ? -1 : 1)}`,
      ease: "power2.inOut",
    });

    gsap.to(headings, {
      duration: 1,
      y: direction === "right" ? `+=${100}%` : `-=${100}%`,
      ease: "power2.inOut",
    });

    if (scrollCount === 0) {
      gsap.to(headings, {
        duration: 1,
        y: `0`,
        ease: "power2.inOut",
      });
    } else if (scrollCount === 3 && direction === "right") {
      gsap.to(headings, {
        duration: 1,
        y: `-=${300}%`,
        ease: "power2.inOut",
      });
    }
  }
};

// Initialize Clock
const clock = new THREE.Clock();

// Animation Loop
const animate = (spheresGroup) => {
  renderer.render(scene, camera);
  spheresGroup.children.forEach((sphere) => {
    sphere.rotation.y = clock.getElapsedTime() * 0.02;
  });
  requestAnimationFrame(() => animate(spheresGroup));
};

let lastScrollTime = 0;
let scrollCount = 0;

// Main Function
const main = () => {
  loadHDRI();
  createBigSphere();
  const spheresGroup = createSpheresGroup();

  window.addEventListener("resize", handleResize);

  const headings = document.querySelectorAll(".heading");

  window.addEventListener("wheel", (event) =>
    handleScroll(event, spheresGroup, headings)
  );

  let startX = 0;
  let isSwiping = false;

  window.addEventListener("pointerdown", (event) => {
    startX = event.clientX;
    isSwiping = true;
  });

  window.addEventListener("pointermove", (event) => {
    if (isSwiping) handleSwipe(event, spheresGroup, headings);
  });

  window.addEventListener("pointerup", () => {
    isSwiping = false;
  });

  animate(spheresGroup);
};

main();
