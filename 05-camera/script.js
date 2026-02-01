import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

//console.log(THREE);
//console.log(THREE.OrthographicCamera);
console.log(OrbitControls);

const sizes = {
  width: 800,
  height: 600,
};

const curser = {
  x: 0,
  y: 0,
};

window.addEventListener("mousemove", (event) => {
  curser.x = event.clientX / sizes.width - 0.5;
  curser.y = -(event.clientY / sizes.height - 0.5);
});

const scene = new THREE.Scene();

const geometry = new THREE.BoxGeometry(1, 1, 1, 5, 5, 5);
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 });

const cube = new THREE.Mesh(geometry, material);

scene.add(cube);

const camera = new THREE.PerspectiveCamera(
  75,
  sizes.width / sizes.height,
  0.1,
  100
);

//const aspectRatio = sizes.width / sizes.height;

//const camera = new THREE.OrthographicCamera(
//-1 * aspectRatio,
//1 * aspectRatio,
//1,
//-1,
//0.1,
//1000
//);

console.log(camera.position.length());

const canvas = document.querySelector(".webgl");

camera.position.z = 5;

camera.lookAt(cube.position);

scene.add(camera);

const control = new OrbitControls(camera, canvas);

control.enableDamping = true;
control.update();

console.log(camera.position.length());

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector(".webgl"),
});

renderer.setSize(sizes.width, sizes.height);

const clock = new THREE.Clock();

const animate = () => {
  const elapsedTime = clock.getElapsedTime();

  //cube.rotation.y = Math.PI * elapsedTime;
  //cube.rotation.z = Math.PI * elapsedTime;

  //cube.rotation.x = Math.sin(curser.x * Math.PI * 2) * 3;
  //cube.rotation.z = Math.cos(curser.x * Math.PI * 2) * 3;
  //cube.rotation.y = curser.x * 5;

  //cube.position.x = curser.x * 10;
  //cube.position.y = curser.y * 10;

  //camera.lookAt(cube.position);

  control.update();
  renderer.render(scene, camera);

  window.requestAnimationFrame(animate);
};

animate();
