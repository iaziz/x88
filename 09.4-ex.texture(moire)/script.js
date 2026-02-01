"use strict";

import "./styles.css";

import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";

const canvas = document.getElementById("webgl");

const loadingManager = new THREE.LoadingManager();

loadingManager.onStart = () => console.log("loading started");

loadingManager.onProgress = () => console.log("Loading Progressing");

loadingManager.onLoad = () => console.log("loading completed");

loadingManager.onError = () => console.log("eeerror");

const textureLoader = new THREE.TextureLoader(loadingManager);

const texture = textureLoader.load("/moire.png");

texture.minFilter = THREE.NearestFilter;

const scene = new THREE.Scene();

const geometry = new THREE.BoxGeometry(1, 1, 1, 30, 30, 30);
const material = new THREE.MeshBasicMaterial({ map: texture });

const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(0, 0, 2);
camera.lookAt(cube.position);

const controls = new OrbitControls(camera, canvas);

controls.enableDamping = true;

controls.update();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});

window.addEventListener("dblclick", () => {
  if (!document.fullscreenElement) {
    canvas.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
});

const renderer = new THREE.WebGLRenderer({ canvas });

const clock = new THREE.Clock();

const animate = () => {
  controls.update();

  renderer.setSize(window.innerWidth, window.innerHeight);
  //render.setPixelRatio(Math.min(window.devicePixelRatio, 3));

  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();

///**********DEBUG***********\\\

import * as dat from "dat.gui";

const gui = new dat.GUI({ closed: true });

const parameters = {
  color: 0xffffff,
  spin: () =>
    gsap.to(cube.rotation, { duration: 1, y: cube.rotation.y + Math.PI * 2 }),
};

gui.add(parameters, "spin");

gui.add(cube.position, "x", -3, 3, 0.001);
gui.add(cube.position, "y", -3, 3, 0.001);
gui.add(cube.position, "z", -3, 3, 0.001);

gui
  .addColor(parameters, "color")
  .onChange(() => material.color.set(parameters.color));
