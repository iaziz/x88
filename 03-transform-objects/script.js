import * as THREE from "three";

const scene = new THREE.Scene();
/*const geometrey = new THREE.BoxGeometry(1, 1, 1);*/
/*const material = new THREE.MeshBasicMaterial({ color: 0x98d8aa });*/
/*const mesh = new THREE.Mesh(geometrey, material);*/
/*scene.add(mesh);*/

const cube1 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0xff0000 })
);

const cube2 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0x00ff00 })
);

const cube3 = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshBasicMaterial({ color: 0xffffff })
);

const group = new THREE.Group();

group.add(cube1);
group.add(cube2);
group.add(cube3);

scene.add(group);

cube1.position.set(-1, 0, 0);

cube2.position.set(1, 0, 1);
cube2.rotation.y = 1;

cube3.position.set(3, 0, 0);

group.position.x = -0.3;

group.position.y = 0.5;

group.position.z = 1;

//mesh.position.set(0.7, -0.6, 1);

//mesh.position.x = 0.7;
//mesh.position.y = -0.6;
//mesh.position.z = 1;

// AxesHelper

const axes = new THREE.AxesHelper(2);

scene.add(axes);

axes.scale.x = 2;
axes.scale.y = 2;
axes.scale.z = 2;

// Scales

/*mesh.scale.x = 2;*/
/*mesh.scale.y = 0.5;*/
/*mesh.scale.z = 0.3;*/

//mesh.scale.set(2, 0.5, 0.3);

// Rotation

/*mesh.rotation.reorder("YXZ");*/

/*mesh.rotation.x = Math.PI * 0.25;*/
/*mesh.rotation.y = Math.PI * 0.26;*/
/*mesh.rotation.z = 0;*/

//mesh.position.normalize();
//console.log(mesh.position.length());

// Camera

const sizes = {
  width: 800,
  height: 600,
};

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height);
camera.position.z = 5;
camera.position.x = 1;
camera.position.y = 1;

//console.log(mesh.position.distanceTo(camera.position));

//camera.lookAt(new THREE.Vector3(1, -1, 0));
//camera.lookAt(mesh.position);

// Renderer

const renderer = new THREE.WebGLRenderer({
  canvas: document.querySelector("canvas.webgl"),
});

renderer.setSize(sizes.width, sizes.height);

renderer.render(scene, camera);
