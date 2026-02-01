"use strict";

import "./styles.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";

const canvas = document.getElementsByClassName("webgl")[0];

const loadingManager = new THREE.LoadingManager();

loadingManager.onStart = () => console.log("loading started");

loadingManager.onProgress = () => console.log("progressing....");

loadingManager.onLoad = () => console.log("Loaded....");

loadingManager.onError = () => console.log("nothing is right anymore....");

const textureLoader = new THREE.TextureLoader(loadingManager);

//const texture= textureLoader.load("/textures/mapcaps/2.5.jpg");

const scene = new THREE.Scene();

const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(2, 5, 4, 4),
  new THREE.MeshDepthMaterial({ color: 0x210062 })
);

scene.add(sphere);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(0, 0, 4);
camera.lookAt(sphere.position);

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
  renderer.setClearColor(0xff0303);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();

////****DEBUG****\\\\
