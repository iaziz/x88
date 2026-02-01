"use strict";

import "./styles.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";

const canvas = document.getElementById("webgl");

//const image = new Image();
//const texture = new THREE.Texture(image);

//image.onload = () => {
//texture.needsUpdate = true;
//console.log("image loaded");
//};

//image.src = "/texture.jpg";

const loadingManager = new THREE.LoadingManager();

loadingManager.onStart = () => console.log("loading started");

loadingManager.onProgress = () => console.log("loading progresses");

loadingManager.onLoad = () => console.log("Loaded");

loadingManager.onError = () => console.log("something is not going well");

const textureLoader = new THREE.TextureLoader(loadingManager);
const texture = textureLoader.load("/texture.jpg");

//texture.repeat.x = 3;
//texture.repeat.y = 2;

//texture.wrapS = THREE.MirroredRepeatWrapping;
//texture.wrapT = THREE.MirroredRepeatWrapping;

//texture.offset.x = 0.5;
//texture.offset.y = 0.5;

//texture.rotation = Math.PI / 4;

//texture.center.x = 0.5;
//texture.center.y = 0.5;

texture.minFilter = THREE.NearestFilter;

const scene = new THREE.Scene();

//const geometry = new THREE.SphereGeometry(1, 30, 30);
const geometry = new THREE.BoxGeometry(1, 1, 1, 30, 30, 30);
const material = new THREE.MeshBasicMaterial({
  map: texture,
  //wireframe: true,
});

console.log(geometry.attributes.uv);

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

const renderer = new THREE.WebGLRenderer({ canvas: canvas });

const clock = new THREE.Clock();

const animate = () => {
  controls.update();

  //cube.rotation.y = clock.getElapsedTime();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();

///********DEBUG*********\\\

import * as dat from "dat.gui";

const gui = new dat.GUI({ closed: true });

const parameters = {
  color: 0xff0000,
  spin: () => {
    gsap.to(cube.rotation, { duration: 1, y: cube.rotation.y + Math.PI * 2 });
  },
};

gui.add(cube.position, "x", -3, 3, 0.001);
gui.add(cube.position, "y", -3, 3, 0.001);
gui.add(cube.position, "z", -3, 3, 0.001);

gui.add(parameters, "spin");

gui.addColor(parameters, "color").onChange(() => {
  material.color.set(parameters.color);
});
