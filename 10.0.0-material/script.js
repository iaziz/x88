"use strict";

import "./styles.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

import gsap from "gsap";

const canvas = document.getElementsByClassName("webgl");

const loadingManager = new THREE.LoadingManager();

loadingManager.onStart = () => console.log("getting started");

loadingManager.onProgress = () => console.log("on progress");

loadingManager.onLoad = () => console.log("loaded");

loadingManager.onError = () => console.log("nothing is right");

const textureLoader = new THREE.TextureLoader(loadingManager);

const texture = textureLoader.load("/texture.jpg");
const alphaMap = textureLoader.load("/alphaMap.jpg");
const AlphaMapI = textureLoader.load("/AlphaMap.I.jpg");
const matcapTexture = textureLoader.load("/textures/matcaps/1.png");
const matcapTextureXXA = textureLoader.load("/textures/matcaps/2.5.jpg");
const matcapTextureIII = textureLoader.load("/textures/matcaps/3.png");

const scene = new THREE.Scene();

const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(1),
  new THREE.MeshBasicMaterial({
    color: 0xffffff,
    wireframe: false,
    map: texture,
    transparent: true,
    opacity: 1,
  })
);

console.log(sphere.material);

//sphere.material.wireframe = true;
//sphere.material.opacity = 1;
//sphere.material.alphaMap = alphaMap;
sphere.material.alphaMap = AlphaMapI;

const plane = new THREE.Mesh(
  new THREE.PlaneGeometry(1.25, 1.25),
  new THREE.MeshNormalMaterial()
);

//plane.material.wireframe = true;
plane.material.flatShading = true;

const torus = new THREE.Mesh(
  new THREE.TorusGeometry(0.3, 0.2, 16, 32),
  new THREE.MeshMatcapMaterial()
);

torus.material.matcap = matcapTextureXXA;
torus.material.matcap = matcapTextureIII;

scene.add(sphere, plane, torus);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(3, 0, 4.5);

camera.lookAt(torus.position);

sphere.position.x = -3;

plane.position.x = 0;

torus.position.x = 2;

const controls = new OrbitControls(camera, canvas[0]);

controls.enableDamping = true;
controls.update();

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

const renderer = new THREE.WebGLRenderer({ canvas: canvas[0] });

const clock = new THREE.Clock();

const animate = () => {
  const elapsedTime = clock.getElapsedTime();

  sphere.rotation.y = (elapsedTime * Math.PI) / 2;

  plane.rotation.x = (elapsedTime * Math.PI) / 2;
  plane.rotation.y = (elapsedTime * Math.PI) / 2;

  torus.rotation.x = (elapsedTime * Math.PI) / 2;
  torus.rotation.y = (elapsedTime * Math.PI) / 2;

  controls.update();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));

  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();

///**********DEBUG**********\\\

import * as dat from "dat.gui";

const gui = new dat.GUI({ closed: true });

gui.add(camera.position, "z", 3, 10, 0.1, 100);
