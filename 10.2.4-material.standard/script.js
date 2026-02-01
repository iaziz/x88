"use strict";

import "./styles.css";

import * as THREE from "three";

import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

import gsap from "gsap";

const canvas = document.getElementsByClassName("webgl");

const loadingManager = new THREE.LoadingManager();

loadingManager.onStart = () => console.log("starting...");

loadingManager.onProgress = () => console.log("progressing....");

loadingManager.onLoad = () => console.log("LOADED");

loadingManager.onError = () => console.log("errr");

const textureLoader = new THREE.TextureLoader(loadingManager);

const texture = textureLoader.load("/texture.jpg");
const blueTexture = textureLoader.load("/blueTexture.jpg");

texture.magFilter = THREE.NearestFilter;
texture.minFilter = THREE.LinearFilter;

const scene = new THREE.Scene();

const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(1, 50),
  new THREE.MeshStandardMaterial()
);

sphere.material.wireframe = true;
//sphere.material.map = texture;
sphere.material.map = blueTexture;

sphere.material.metalness = 0.45;
sphere.material.roughness = 0.65;

scene.add(sphere);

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

camera.position.set(0, 0, 2);

camera.lookAt(sphere.position);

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

  sphere.rotation.x = elapsedTime / 1.5;
  sphere.rotation.z = elapsedTime / 1.5;

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
  renderer.render(scene, camera);
  window.requestAnimationFrame(animate);
};

animate();

//////********************DEBUG******************\\\\\

import * as dat from "dat.gui";

const gui = new dat.GUI({ closed: true });

const parameter = {
  color: 0xffffff,
};

gui
  .addColor(parameter, "color")
  .onChange(() => sphere.material.color.set(parameter.color));

gui.add(sphere.material, "metalness", 0, 1, 0.0001);
gui.add(sphere.material, "roughness", 0, 1, 0.0001);
