"use strict";

import "./styles.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";

const canvas = document.getElementById("webgl");

const scene = new THREE.Scene();

const geometry = new THREE.BoxGeometry(1, 1, 1, 15, 15, 15);
const material = new THREE.MeshBasicMaterial({
  color: 0xff00ff,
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

camera.position.set(0, 0, 2.5);
camera.lookAt(cube.position);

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

  //cube.rotation.y = clock.getElapsedTime();
  //cube.rotation.x = clock.getElapsedTime();

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();

// DEBUG

import * as dat from "dat.gui";

const gui = new dat.GUI({ closed: true });
//gui.hide();

//gui.add(cube.position, "y").min(-3).max(3).step(0.001);

gui.add(cube.position, "x", -3, 3, 0.001);
gui.add(cube.position, "y", -3, 3, 0.001);
gui.add(cube.position, "z", -3, 3, 0.001);

gui.add(cube, "visible");
gui.add(material, "wireframe");

///**************************************\\\
///***************changing color*********\\\

const parameters = {
  color: 0x0000ff,
  spin: () => {
    gsap.to(cube.rotation, { duration: 1, y: cube.rotation.y + Math.PI * 2 });
  },
};

gui.addColor(parameters, "color").onChange(() => {
  material.color.set(parameters.color);
});

///***************************************\\\
///*****changing color with gradient******\\\

const folder = gui.addFolder("Gradient");

const gradientParams = {
  hueStart: 0,
  hueEnd: 0.667,
};

folder.add(gradientParams, "hueStart", 0, 1).name("start hue");
folder.add(gradientParams, "hueEnd", 0, 1).name("end hue");

const updateColor = () => {
  const startColor = new THREE.Color().setHSL(gradientParams.hueStart, 1, 0.5);
  const endColor = new THREE.Color().setHSL(gradientParams.hueEnd, 1, 0.5);

  const alpha = 0.05;
  material.color.lerpColors(startColor, endColor, alpha);
};

folder.__controllers.forEach((controller) => {
  controller.onChange(updateColor);
});

updateColor();

gui.add(parameters, "spin");
