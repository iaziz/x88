"use strict";

import "./styles.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

import gsap from "gsap";

const canvas = document.getElementsByClassName("webgl");

const loadingManager = new THREE.LoadingManager();

loadingManager.onStart = () => console.log("starting..........");

loadingManager.onProgress = () => console.log("progressing.........");

loadingManager.onLoad = () => console.log("Loading completed");

loadingManager.onError = () => console.log("errrr");

const textureLoader = new THREE.TextureLoader(loadingManager);

//const texture = textureLoader.load("/texture.jpg");

const scene = new THREE.Scene();

const tetra = new THREE.Mesh(
  new THREE.TetrahedronGeometry(2, 0),
  new THREE.MeshToonMaterial({
    color: 0xffffff,
    lightMapIntensity: 100,
    shadowSide: THREE.BackSide,
    transparent: true,
    wireframe: false,
    wireframeLinejoin: "bevel",
  })
);

scene.add(tetra);

const AmbientLight = new THREE.AmbientLight(0xffffff, 0.5);

scene.add(AmbientLight);

const pointLight = new THREE.PointLight(0xffffff, 0.5);

pointLight.position.set(2, 3, 4);

scene.add(pointLight);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(0, 0, 4);

camera.lookAt(tetra.position);

const controls = new OrbitControls(camera, canvas[0]);

controls.enableDamping = true;

controls.update();

const renderer = new THREE.WebGLRenderer({ canvas: canvas[0] });

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});

window.addEventListener("dblclick", () => {
  if (!document.fullscreenElement) {
    canvas[0].requestFullscreen();
  } else {
    document.exitFullscreen();
  }
});

const clock = new THREE.Clock();

const animate = () => {
  const elapsedTime = clock.getElapsedTime();
  controls.update();

  tetra.rotation.x = Math.PI * 0.2 * elapsedTime;
  tetra.rotation.z = Math.PI * 0.2 * elapsedTime;

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.innerWidth, window.innerHeight, 3));

  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();

//////*************DEBUG*************\\\\
