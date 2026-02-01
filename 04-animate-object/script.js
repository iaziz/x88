//console.log("Hello World!");

import * as THREE from "three";
import gsap from "gsap";

const scene = new THREE.Scene();
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

const camera = new THREE.PerspectiveCamera(75, 800 / 600);
camera.position.set(0, 0, 5);

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector(".webgl"),
});

renderer.setSize(800, 600);

//let time = Date.now();

const clock = new THREE.Clock();

gsap.to(cube.position, {
  duration: 1,
  x: 1,
  z: 1,
  repeat: -1,
  yoyo: true,
});

const animate = () => {
  //const currentTime = Date.now();
  //const deltaTime = currentTime - time;
  //time = currentTime;

  const elapsedTime = clock.getElapsedTime();

  window.requestAnimationFrame(animate);

  //cube.rotation.x += 0.001 * deltaTime;
  //cube.rotation.y += 0.001 * deltaTime;
  //cube.rotation.z += 0.001 * deltaTime;

  //cube.rotation.x = elapsedTime * Math.PI * 1;
  //cube.rotation.y = elapsedTime * Math.PI * 1;
  //cube.rotation.z = elapsedTime * Math.PI * 1;

  cube.rotation.x = Math.PI * elapsedTime;
  cube.rotation.y = Math.PI * elapsedTime;
  cube.rotation.z = Math.PI * elapsedTime;

  //cube.position.x = Math.cos(elapsedTime);
  //cube.position.y = Math.sin(elapsedTime );
  //cube.position.y = Math.cos(elapsedTime);
  //cube.position.z = Math.sin(elapsedTime);

  renderer.render(scene, camera);
};

animate();
