"use strict";

import "./styles.css";

import * as THREE from "./three.js-master/build/three.js";
import { OrbitControls } from "./three.js-master/examples/jsm/controls/OrbitControls.js";
import { TextGeometry } from "./three.js-master/examples/jsm/geometries/TextGeometry.js";
import { FontLoader } from "./three.js-master/examples/jsm/loaders/FontLoader.js";

import gsap from "./GSAP-master/dist/gsap.js";

const canvas = document.getElementsByClassName("webgl");

const scene = new THREE.Scene();

const loader = new FontLoader();

let text;

const font = loader.load(
  "/fonts/press_start/Press_Start_Regular.json",
  (font) => {
    const textGeometry = new TextGeometry("X", {
      font: font,
      size: 0.5,
      height: 0.2,
      curveSegments: 12,
      bevelEnabled: true,
      bevelTickness: 0.03,
      bevelSize: 0.02,
      bevelOffset: 0,
      bevelSegments: 5,
    });
    const textMaterial = new THREE.MeshBasicMaterial({
      color: 0xff0000,
      wireframe: true,
    });

    text = new THREE.Mesh(textGeometry, textMaterial);
    scene.add(text);

    console.log(font);
  }
);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(0.3, 0.5, 21);

const AmbientLight = new THREE.AmbientLight(0xffffff, 0.5);

scene.add(AmbientLight);

const pointLight = new THREE.PointLight(0xffffff, 0.5);

pointLight.position.set(2, 3, 4);

scene.add(pointLight);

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

  gsap.to(camera.position, {
    duration: 23,
    y: 0.2,
    z: 0.7,
  });

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
  renderer.render(scene, camera);
  window.requestAnimationFrame(animate);
};

animate();

///////*************DEBUG**************\\\\\\\

import * as dat from "./dat.gui-master/build/dat.gui.js";

const gui = new dat.GUI({ closed: true });

const parameters = {
  color: 0xffffff,
};
