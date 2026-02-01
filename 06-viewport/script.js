"use strict";

import "./styles.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const canvas = document.getElementById("webgl");

const scene = new THREE.Scene();
const geometry = new THREE.BoxGeometry(1, 1, 1, 5, 5, 5);
const material = new THREE.MeshBasicMaterial({
  color: 0xff0000,
  wireframe: true,
});
const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.update();

window.addEventListener("resize", (event) => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
});

window.addEventListener("dblclick", (event) => {
  if (!document.fullscreenElement) {
    canvas.requestFullscreen();
    console.log("going fullscreen");
  } else {
    document.exitFullscreen();
    console.log("leaving fullscreen");
  }
});

camera.position.set(0, 0, 3);
camera.lookAt(cube.position);

scene.add(camera);

const renderer = new THREE.WebGLRenderer({ canvas: canvas });

const animate = () => {
  controls.update();
  renderer.setSize(window.innerWidth, window.innerHeight);
  //renderer.setPixelRatio(window.devicePixelRatio);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
  renderer.render(scene, camera);
  window.requestAnimationFrame(animate);
};

animate();
