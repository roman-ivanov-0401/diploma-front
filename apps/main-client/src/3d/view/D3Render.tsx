import { ReactNode, useEffect, useRef } from 'react';
import { useThemeStore } from '../../theme';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { STLLoader } from 'three/examples/jsm/loaders/STLLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export interface ID3RenderProps {
	width: number;
	/** Полный URL к `.stl` или `.obj` для предпросмотра (например из `resolveGatewayAssetUrl`). */
	modelUrl?: string | null;
}

function modelKind(url: string): 'stl' | 'obj' | null {
	const u = url.split('?')[0]?.toLowerCase() ?? '';
	if (u.endsWith('.stl')) {
		return 'stl';
	}
	if (u.endsWith('.obj')) {
		return 'obj';
	}
	return null;
}

export const D3Render = (props: ID3RenderProps): ReactNode => {
	const { width, modelUrl } = props;
	const { darkMode } = useThemeStore();
	const containerRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		const container = containerRef.current;
		const url = modelUrl?.trim();
		if (!container || !width || width < 32 || !url) {
			return;
		}

		const kind = modelKind(url);
		if (!kind) {
			return;
		}

		const scene = new THREE.Scene();
		const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100000);
		camera.position.set(200, 200, 200);

		const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
		renderer.setSize(width, width);
		renderer.setPixelRatio(Math.min(typeof window !== 'undefined' ? window.devicePixelRatio : 1, 2));
		container.appendChild(renderer.domElement);

		const modelColor = darkMode ? 0x888888 : 0xcccccc;
		const backgroundColor = darkMode ? 0x1a1a1a : 0xe8e8e8;
		scene.background = new THREE.Color(backgroundColor);

		const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 1.2);
		scene.add(hemiLight);
		const dirLight = new THREE.DirectionalLight(0xffffff, 0.9);
		dirLight.position.set(100, 200, 80);
		scene.add(dirLight);

		const controls = new OrbitControls(camera, renderer.domElement);
		controls.enableDamping = true;

		let root: THREE.Object3D | null = null;
		let disposed = false;
		let raf = 0;

		const fitCameraToObject = (object: THREE.Object3D) => {
			const box = new THREE.Box3().setFromObject(object);
			const size = box.getSize(new THREE.Vector3());
			const center = box.getCenter(new THREE.Vector3());
			const maxDim = Math.max(size.x, size.y, size.z, 1);
			const dist = maxDim * 2.2;
			camera.position.set(center.x + dist * 0.6, center.y + dist * 0.5, center.z + dist * 0.6);
			camera.lookAt(center);
			controls.target.copy(center);
			controls.update();
		};

		const tick = () => {
			if (disposed) {
				return;
			}
			raf = requestAnimationFrame(tick);
			controls.update();
			renderer.render(scene, camera);
		};

		const disposeRoot = () => {
			if (!root) {
				return;
			}
			root.traverse((c) => {
				if (c instanceof THREE.Mesh) {
					c.geometry?.dispose();
					const m = c.material;
					if (Array.isArray(m)) {
						m.forEach((x) => x.dispose());
					} else {
						m?.dispose();
					}
				}
			});
			scene.remove(root);
			root = null;
		};

		if (kind === 'stl') {
			const loader = new STLLoader();
			loader.load(
				url,
				(geometry) => {
					if (disposed) {
						geometry.dispose();
						return;
					}
					geometry.computeVertexNormals();
					const mat = new THREE.MeshPhongMaterial({
						color: modelColor,
						specular: 0x222222,
						shininess: 60,
					});
					const mesh = new THREE.Mesh(geometry, mat);
					mesh.rotation.x = -Math.PI / 2;
					root = mesh;
					scene.add(mesh);
					fitCameraToObject(mesh);
					tick();
				},
				undefined,
				() => {
					if (!disposed) {
						tick();
					}
				},
			);
		} else {
			const loader = new OBJLoader();
			loader.load(
				url,
				(object) => {
					if (disposed) {
						object.traverse((c) => {
							if (c instanceof THREE.Mesh) {
								c.geometry?.dispose();
								const m = c.material;
								if (Array.isArray(m)) {
									m.forEach((x) => x.dispose());
								} else {
									m?.dispose();
								}
							}
						});
						return;
					}
					object.rotation.x = -Math.PI / 2;
					root = object;
					scene.add(object);
					fitCameraToObject(object);
					tick();
				},
				undefined,
				() => {
					if (!disposed) {
						tick();
					}
				},
			);
		}

		return () => {
			disposed = true;
			cancelAnimationFrame(raf);
			controls.dispose();
			disposeRoot();
			renderer.dispose();
			if (renderer.domElement.parentNode === container) {
				container.removeChild(renderer.domElement);
			}
		};
	}, [darkMode, width, modelUrl]);

	if (!width || width < 32) {
		return <div ref={containerRef} />;
	}

	if (!modelUrl?.trim() || !modelKind(modelUrl.trim())) {
		return (
			<div
				ref={containerRef}
				style={{
					width,
					height: width,
					display: 'flex',
					alignItems: 'center',
					justifyContent: 'center',
					background: 'var(--ant-color-fill-quaternary, #f5f5f5)',
					borderRadius: 8,
				}}
			/>
		);
	}

	return <div ref={containerRef} />;
};
