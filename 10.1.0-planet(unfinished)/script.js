"use strict";

import "./styles.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

import gsap from "gsap";

const canvas = document.getElementsByClassName("webgl");

const loadingManager = new THREE.LoadingManager();

loadingManager.onStart = () => console.log("loading started");

loadingManager.onProgress = () => console.log("loading Progressing");

loadingManager.onLoad = () => console.log("loading complete");

loadingManager.onError = () => console.log("eeerror");

const textureLoader = new THREE.TextureLoader(loadingManager);

const texture = textureLoader.load("/texture/texture.jpg");

const alphaPlanetGround = textureLoader.load("/alphaMap/AlphaMap.I.jpg");

const scene = new THREE.Scene();

const planetSphere = new THREE.SphereGeometry(2.4, 32);

const moonSphere = new THREE.SphereGeometry(1, 30);

const planet = new THREE.Mesh(
  planetSphere,
  new THREE.MeshBasicMaterial({
    color: 0xffffff,
    wireframe: false,
    transparent: true,
    opacity: 1,
  })
);

planet.material.map = texture;
planet.material.alphaMap = alphaPlanetGround;

planet.position.x = 0;

const moon = new THREE.Mesh(
  moonSphere,
  new THREE.MeshBasicMaterial({
    color: 0xffffff,
    wireframe: false,
    transparent: true,
    opacity: 1,
  })
);

moon.material.map = texture;

moon.position.x = 4;

scene.add(planet, moon);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(0, 0, 9);
camera.lookAt(planet.position);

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

  planet.rotation.y = elapsedTime / 2;

  moon.rotation.y = elapsedTime * 1.3;

  //moon.position.z = 3;

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));

  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();

///**********DEBUG**********\\\
