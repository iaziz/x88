"use strict";

import "./styles.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const canvas = document.getElementById("webgl");

const scene = new THREE.Scene();
const renderer = new THREE.WebGLRenderer({ canvas });
const geometry = new THREE.BoxGeometry(1, 1, 1, 20, 20, 20);
const material = new THREE.MeshBasicMaterial({
  color: 0x8758ff,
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

camera.position.set(0, 0, 4);
camera.lookAt(cube.position);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.update();

scene.add(camera);

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
  console.log("resizzing");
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

  const elapsedTime = clock.getElapsedTime();

  cube.rotation.x = elapsedTime * 0.3;
  cube.rotation.y = elapsedTime * 0.3;
  cube.rotation.z = elapsedTime * 0.3;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();
