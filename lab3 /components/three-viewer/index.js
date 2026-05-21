import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export function createRoverPreview(container) {
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        100
    );

    camera.position.set(0, 1.5, 4);

    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });

    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0x111122, 2);
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 2);
    dirLight.position.set(5, 5, 5);
    scene.add(dirLight);

    const loader = new GLTFLoader();

    loader.load(
        "./models/rover.glb",
        (gltf) => {
            const rover = gltf.scene;

            const box = new THREE.Box3().setFromObject(rover);
            const size = box.getSize(new THREE.Vector3());
            const center = box.getCenter(new THREE.Vector3());

            rover.position.x -= center.x;
            rover.position.y -= box.min.y;
            rover.position.z -= center.z;

            const maxSize = Math.max(size.x, size.y, size.z);
            const scale = 3 / maxSize;

            rover.scale.setScalar(scale);

            scene.add(rover);

            animate();

            function animate() {
                requestAnimationFrame(animate);
                rover.rotation.y += 0.01;
                renderer.render(scene, camera);
            }
        },
        undefined,
        () => {
            container.innerHTML = `
                <div style="color:#ff5555;font-weight:700;text-align:center;padding-top:80px;">
                    ROVER NOT FOUND
                </div>
            `;
        }
    );
}
