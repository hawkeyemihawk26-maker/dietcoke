import * as THREE from "./vendor/three.module.js";

document.documentElement.classList.add("js-ready");

const progressBar = document.querySelector(".progress span");
const reveals = document.querySelectorAll(".reveal");
const parallaxCards = document.querySelectorAll(".parallax-card");
const tabs = document.querySelectorAll(".choice-tab");
const choiceOutput = document.querySelector(".choice-output");

const canvas = document.querySelector("#stage");
const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true,
  powerPreference: "high-performance",
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 0, 7);

const bubbleMaterial = new THREE.MeshPhysicalMaterial({
  color: 0xffffff,
  transparent: true,
  opacity: 0.58,
  metalness: 0,
  roughness: 0.04,
  transmission: 0.35,
});

const redMaterial = new THREE.MeshBasicMaterial({
  color: 0xee1b2e,
  transparent: true,
  opacity: 0.08,
  side: THREE.DoubleSide,
});

const bubbleGroup = new THREE.Group();
scene.add(bubbleGroup);

const bubbles = Array.from({ length: 54 }, (_, index) => {
  const size = 0.024 + Math.random() * 0.11;
  const bubble = new THREE.Mesh(new THREE.SphereGeometry(size, 18, 18), bubbleMaterial);
  bubble.position.set(
    -4.8 + Math.random() * 9.6,
    -3.2 + Math.random() * 6.4,
    -1.8 + Math.random() * 2.5,
  );
  bubble.userData = {
    baseX: bubble.position.x,
    baseZ: bubble.position.z,
    drift: Math.random() * Math.PI * 2,
    speed: 0.18 + Math.random() * 0.62,
    index,
  };
  bubbleGroup.add(bubble);
  return bubble;
});

const ribbon = new THREE.Mesh(
  new THREE.TorusGeometry(2.7, 0.018, 12, 160, Math.PI * 1.35),
  redMaterial,
);
ribbon.position.set(2.6, -1.15, -0.8);
ribbon.rotation.set(1.24, 0.18, -0.52);
scene.add(ribbon);

scene.add(new THREE.AmbientLight(0xffffff, 1.8));
const light = new THREE.DirectionalLight(0xffffff, 2.8);
light.position.set(3, 5, 5);
scene.add(light);

let targetProgress = 0;
let easedProgress = 0;
let pointerX = 0;
let pointerY = 0;

const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
const lerp = (start, end, amount) => start + (end - start) * amount;

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { rootMargin: "0px 0px -12% 0px", threshold: 0.16 },
);

reveals.forEach((item) => observer.observe(item));

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");
    choiceOutput.textContent = tab.dataset.copy;
  });
});

function measureScroll() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  targetProgress = maxScroll > 0 ? clamp(window.scrollY / maxScroll, 0, 1) : 0;
  progressBar.style.width = `${targetProgress * 100}%`;

  parallaxCards.forEach((card) => {
    const rect = card.getBoundingClientRect();
    const center = rect.top + rect.height / 2;
    const viewportCenter = window.innerHeight / 2;
    const ratio = clamp((center - viewportCenter) / window.innerHeight, -1, 1);
    const strength = Number(card.dataset.parallax || 0);
    card.style.setProperty("--parallax-y", `${ratio * strength * 120}px`);
    card.style.setProperty("--parallax-r", `${ratio * strength * -8}deg`);
  });
}

function onResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
  renderer.setSize(window.innerWidth, window.innerHeight);
  measureScroll();
}

window.addEventListener("scroll", measureScroll, { passive: true });
window.addEventListener("resize", onResize);
window.addEventListener(
  "pointermove",
  (event) => {
    pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
    pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
  },
  { passive: true },
);

function animate(time) {
  easedProgress = lerp(easedProgress, targetProgress, 0.065);

  bubbleGroup.rotation.y = easedProgress * 0.9 + pointerX * 0.08;
  bubbleGroup.rotation.x = pointerY * -0.04;
  ribbon.rotation.z = -0.52 + easedProgress * 1.1;
  ribbon.position.x = 2.6 - easedProgress * 5.2;
  ribbon.position.y = -1.15 + Math.sin(easedProgress * Math.PI * 2) * 0.42;
  ribbon.material.opacity = 0.06 + Math.sin(easedProgress * Math.PI) * 0.06;

  bubbles.forEach((bubble) => {
    const nextY = bubble.position.y + bubble.userData.speed * 0.008;
    bubble.position.y = nextY > 3.4 ? -3.4 : nextY;
    bubble.position.x =
      bubble.userData.baseX + Math.sin(time * 0.001 + bubble.userData.drift) * 0.12;
    bubble.position.z =
      bubble.userData.baseZ + Math.cos(time * 0.0008 + bubble.userData.index) * 0.12;
  });

  camera.position.x = lerp(camera.position.x, pointerX * 0.12, 0.04);
  camera.position.y = lerp(camera.position.y, -pointerY * 0.08, 0.04);
  camera.lookAt(0, 0, 0);

  renderer.render(scene, camera);
  requestAnimationFrame(animate);
}

measureScroll();
requestAnimationFrame(animate);
