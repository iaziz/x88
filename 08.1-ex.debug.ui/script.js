"use strict";

import "./styles.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import * as dat from "dat.gui";

const canvas = document.getElementById("webgl");

const scene = new THREE.Scene();
const geometry = new THREE.BoxGeometry(1, 1, 1, 28, 28, 28);
const material = new THREE.MeshBasicMaterial({
  color: 0xaa0088,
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

camera.position.set(0, 0, 3);
camera.lookAt(cube.position);

const controls = new OrbitControls(camera, canvas);

controls.enableDamping = true;
controls.update();

scene.add(camera);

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

const renderer = new THREE.WebGLRenderer({ canvas });

const clock = new THREE.Clock();

const animate = () => {
  const elapsedTime = clock.getElapsedTime();

  cube.rotation.x = elapsedTime;
  cube.rotation.y = elapsedTime;
  cube.rotation.z = elapsedTime;

  controls.update();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();

//********DEBUG**********\\

const gui = new dat.GUI();

gui.add(cube.position, "x", -3, 3, 0.001);
gui.add(cube.position, "y", -3, 3, 0.001);
gui.add(cube.position, "z", -3, 3, 0.001);

const folder = gui.addFolder("Gradient");

const gradientParams = {
  hueStart: 0,
  hueEnd: 0.667,
};

folder.add(gradientParams, "hueStart", 0, 1).name("Start Hue");
folder.add(gradientParams, "hueEnd", 0, 1).name("End Hue");

const updateColor = () => {
  const startHue = new THREE.Color().setHSL(gradientParams.hueStart, 1, 0.1);
  const endHue = new THREE.Color().setHSL(gradientParams.hueEnd, 1, 0.1);

  const alpha = 0.5;
  material.color.lerpColors(startHue, endHue, alpha);
};

folder.__controllers.forEach((controller) => {
  controller.onChange(updateColor);
});

updateColor();
