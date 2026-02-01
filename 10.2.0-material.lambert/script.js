"use strict";

import "./styles.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";

const canvas = document.getElementsByClassName("webgl")[0];

const loadingManager = new THREE.LoadingManager();

loadingManager.onStart = () => console.log("loading started");

loadingManager.onProgress = () => console.log("progressing..");

loadingManager.onLoad = () => console.log("loading completed");

loadingManager.onError = () => console.log("error");

const textureLoader = new THREE.TextureLoader();

const texture = textureLoader.load("/texture.jpg");

const scene = new THREE.Scene();

const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(1, 26),
  new THREE.MeshLambertMaterial({
    color: 0xffffff,
    emissive: 0xeb455f,
    emissiveIntensity: 0.5,
    //map: texture,
  })
);

scene.add(sphere);

const AmbientLight = new THREE.AmbientLight(0xffffff, 0.5);

scene.add(AmbientLight);

const pointLight = new THREE.PointLight(0xffffff, 0.5);

pointLight.position.x = 2;
pointLight.position.y = 3;
pointLight.position.z = 4;

scene.add(pointLight);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(0, 0, 3);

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
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();
