"use strict";

import "./styles.css";

import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";

const canvas = document.getElementsByClassName("webgl")[0];

const loadingManager = new THREE.LoadingManager();

loadingManager.onStart = () => console.log("starting.....");

loadingManager.onProgress = () => console.log("progressing.....");

loadingManager.onLoad = () => console.log("Loaded");

loadingManager.onError = () => console.log("errr");

const textureLoader = new THREE.TextureLoader(loadingManager);

const g1 = textureLoader.load("/3.jpg");

const g2 = textureLoader.load("/5.jpg");

const scene = new THREE.Scene();

const sphere = new THREE.Mesh(
  new THREE.BoxGeometry(1, 3),
  new THREE.MeshToonMaterial()
);

sphere.material.gradientMap = g1;

scene.add(sphere);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(0, 0, 3);

camera.lookAt(sphere.position);

const AmbientLight = new THREE.AmbientLight(0xffffff, 0.5);

scene.add(AmbientLight);

const pointLight = new THREE.PointLight(0xffffff, 0.5);

pointLight.position.set(2, 3, 4);

scene.add(pointLight);

const controls = new OrbitControls(camera, canvas);

controls.enableDamping = true;

controls.update();

const renderer = new THREE.WebGLRenderer({ canvas: canvas });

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

const clock = new THREE.Clock();

const animate = () => {
  controls.update();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));

  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();

//////********************DEBUG***********************\\\\\\\\\

import * as dat from "dat.gui";

const gui = new dat.GUI({ closed: true });

const parameters = {
  color: 0xffffff,
};

gui
  .addColor(parameters, "color")
  .onChange(() => sphere.material.color.set(parameters.color));
