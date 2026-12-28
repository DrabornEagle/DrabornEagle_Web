// Geometriyi kurmak için Boğaz'daki bütün kent verisini oluşturmak gerekmez.
import * as THREE from 'three';
export function kurAg(k) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(k.P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(k.N, 3)); g.setAttribute('renk', new THREE.Float32BufferAttribute(k.R, 4)); g.setAttribute('du', new THREE.Float32BufferAttribute(k.U, 4)); return g; }
