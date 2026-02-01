"use strict";

import "./styles.css";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import gsap from "gsap";

const canvas = document.getElementsByClassName("webgl");

const loadingManager = new THREE.LoadingManager();

loadingManager.onStart = () => console.log("starting...");

loadingManager.onProgress = () => console.log("progressing...");

loadingManager.onLoad = () => console.log("loading...");

loadingManager.onError = () => console.log("errrr");

const textureLoader = new THREE.TextureLoader(loadingManager);

const texture = textureLoader.load("/texture.jpg");

texture.repeat.x = 3;

texture.center.set(4, 4);

const scene = new THREE.Scene();

const cube = new THREE.Mesh(
  //new THREE.IcosahedronGeometry(1, 0),
  new THREE.SphereGeometry(1, 1, 1, 1),
  new THREE.MeshPhongMaterial()
);

scene.add(cube);

//cube.material.map = texture;
cube.material.shininess = 1000;
cube.material.specular = new THREE.Color(0x1188ff);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  100
);

camera.position.set(0, 0, 3);

camera.lookAt(cube.position);

const AmbientLight = new THREE.AmbientLight(0xffffff, 0.5);

scene.add(AmbientLight);

const pointLight = new THREE.PointLight(0xffffff, 0.5);

scene.add(pointLight);

pointLight.position.x = 2;
pointLight.position.y = 3;
pointLight.position.z = 4;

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
  controls.update();

  cube.rotation.y = clock.getElapsedTime() * 2;
  cube.rotation.z = clock.getElapsedTime() * 2;

  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();

////***********DEBUG************\\\\

import * as dat from "dat.gui";

const parameters = {
  color: 0xffffff,
};

const gui = new dat.GUI({ closed: false });

gui
  .addColor(parameters, "color")
  .onChange(() => cube.material.color.set(parameters.color));
