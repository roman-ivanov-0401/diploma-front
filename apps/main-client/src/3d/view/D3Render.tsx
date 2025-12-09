import { ReactNode, useRef } from 'react';
import { useThemeStore } from '../../theme';
import * as THREE from 'three';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { useEffect } from 'react';

export interface ID3RenderProps {
	width: number;
}

export const D3Render = (props: ID3RenderProps): ReactNode => {
	const { width } = props;

	const { darkMode } = useThemeStore();

	const containerRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		if (width) {
			// Сцена, камера, рендерер
			const scene = new THREE.Scene();
			const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 10000);
			camera.position.set(2000, 2000, 2000);

			const renderer = new THREE.WebGLRenderer({ antialias: true });
			renderer.setSize(width, width);
			containerRef.current!.appendChild(renderer.domElement);

			const modelColor = darkMode ? 0x444444 : 0xffffff;
			const backgroundColor = !darkMode ? 0x444444 : 0xffffff;

			// Свет
			const hemiLight = new THREE.HemisphereLight(modelColor, backgroundColor, 1.5);
			scene.add(hemiLight);

			// Управление мышью
			const controls = new OrbitControls(camera, renderer.domElement);
			controls.enableDamping = true;

			// Загрузка OBJ-модели
			const loader = new OBJLoader();
			loader.load(
				'/11803_Airplane_v1_l1.obj',
				(object) => {
					object.rotation.x = (-1 * Math.PI) / 2;
					scene.add(object);
					animate();
				},
				undefined,
				(error) => {
					console.error('Ошибка загрузки:', error);
				},
			);

			function animate() {
				requestAnimationFrame(animate);
				controls.update();
				renderer.render(scene, camera);
			}
		}
		return () => containerRef.current?.firstChild?.remove();
	}, [darkMode, width]);
	return <div ref={containerRef} />;
};
