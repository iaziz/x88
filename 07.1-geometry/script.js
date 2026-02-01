"use strict";

import "./styles.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const canvas = document.getElementById("webgl");

const scene = new THREE.Scene();

//const geometry = new THREE.BoxGeometry(1, 1, 1, 20, 20, 20);

const geometry = new THREE.BufferGeometry();

//const positionArray = new Float32Array(9);

//positionArray[0] = 0;
//positionArray[1] = 0;
//positionArray[2] = 0;

//positionArray[3] = 0;
//positionArray[4] = 1;
//positionArray[5] = 0;

//positionArray[6] = 1;
//positionArray[7] = 0;
//positionArray[8] = 0;

const positionArray = new Float32Array([0, 0, 0, 0, 1, 0, 1, 0, 0]);

const positionAttribute = new THREE.BufferAttribute(positionArray, 3);

geometry.setAttribute("position", positionAttribute);

const material = new THREE.MeshBasicMaterial({
  color: 0x58287f,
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

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);

  console.log("resizzing");
});

window.addEventListener("dblclick", () => {
  if (!document.fullscreenElement) {
    canvas.requestFullscreen();
    console.log("entering fullscreen");
  } else {
    document.exitFullscreen();
    console.log("leaving fullscreen");
  }
});

const renderer = new THREE.WebGLRenderer({ canvas });

const clock = new THREE.Clock();

const animate = () => {
  const elapsedTime = clock.getElapsedTime();

  controls.update();

  //cube.rotation.x = elapsedTime;
  //cube.rotation.y = elapsedTime;

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();
