import * as THREE from 'three';

export default class ParticleSystem {
    constructor(scene, particleCount = 25000) {
        this.particleCount = particleCount;
        this.scene = scene;
        
        this.geometry = new THREE.BufferGeometry();
        this.currentPositions = new Float32Array(particleCount * 3);
        this.targetPositions = new Float32Array(particleCount * 3);
        this.startPositions = new Float32Array(particleCount * 3);
        this.colors = new Float32Array(particleCount * 3);
        
        this.init();
        this.setupShapes();
        
        this.setShape('hearts');
        
        this.particles = new THREE.Points(this.geometry, this.material);
        this.scene.add(this.particles);
    }
    
    init() {
        const initialColor = new THREE.Color('#00ffff');

        for (let i = 0; i < this.particleCount; i++) {
            const x = (Math.random() - 0.5) * 100;
            const y = (Math.random() - 0.5) * 100;
            const z = (Math.random() - 0.5) * 100;
            
            this.currentPositions[i * 3] = x;
            this.currentPositions[i * 3 + 1] = y;
            this.currentPositions[i * 3 + 2] = z;
            
            this.colors[i * 3] = initialColor.r;
            this.colors[i * 3 + 1] = initialColor.g;
            this.colors[i * 3 + 2] = initialColor.b;
        }

        this.geometry.setAttribute('position', new THREE.BufferAttribute(this.currentPositions, 3));
        this.geometry.setAttribute('color', new THREE.BufferAttribute(this.colors, 3));

        const circleCanvas = document.createElement('canvas');
        circleCanvas.width = 64;
        circleCanvas.height = 64;
        const ctx = circleCanvas.getContext('2d');
        ctx.beginPath();
        ctx.arc(32, 32, 30, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        const circularTexture = new THREE.CanvasTexture(circleCanvas);

        this.material = new THREE.PointsMaterial({
            size: 0.25,
            map: circularTexture,
            vertexColors: true,
            blending: THREE.AdditiveBlending,
            transparent: true,
            opacity: 0.8,
            depthWrite: false,
            alphaTest: 0.05
        });
    }
    
    setupShapes() {
        this.shapes = {
            hearts: () => {
                for (let i = 0; i < this.particleCount; i++) {
                    const t = Math.random() * Math.PI * 2;
                    const x = 16 * Math.pow(Math.sin(t), 3);
                    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
                    const r = Math.random() * 2.5; 
                    const rTheta = Math.random() * Math.PI * 2;
                    this.targetPositions[i * 3] = (x + r * Math.cos(rTheta)) * 0.45;
                    this.targetPositions[i * 3 + 1] = (y + r * Math.sin(rTheta)) * 0.45;
                    this.targetPositions[i * 3 + 2] = (Math.random() - 0.5) * 4;
                }
            },
            flowers: () => {
                for (let i = 0; i < this.particleCount; i++) {
                    const theta = Math.random() * Math.PI * 2;
                    const phi = Math.acos((Math.random() * 2) - 1);
                    const r = 6 * Math.sin(5 * theta) * Math.sin(phi) + (Math.random() * 1.5);
                    this.targetPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
                    this.targetPositions[i * 3 + 1] = r * Math.cos(phi); 
                    this.targetPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
                }
            },
            saturn: () => {
                const ringLimit = Math.floor(this.particleCount * 0.65);
                for (let i = 0; i < this.particleCount; i++) {
                    if (i < ringLimit) {
                        const r = 7 + Math.random() * 5.5;
                        const theta = Math.random() * Math.PI * 2;
                        this.targetPositions[i * 3] = r * Math.cos(theta);
                        this.targetPositions[i * 3 + 1] = (Math.random() - 0.5) * 0.6;
                        this.targetPositions[i * 3 + 2] = r * Math.sin(theta);
                    } else {
                        const theta = Math.random() * Math.PI * 2;
                        const phi = Math.acos((Math.random() * 2) - 1);
                        const r = 4.5 * Math.cbrt(Math.random());
                        this.targetPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
                        this.targetPositions[i * 3 + 1] = r * Math.cos(phi);
                        this.targetPositions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
                    }
                }
            },
            buddha: () => {
                for (let i = 0; i < this.particleCount; i++) {
                    const p = Math.random();
                    let bx, by, bz;
                    if (p < 0.45) {
                        const th = Math.random() * Math.PI * 2;
                        const ph = Math.acos((Math.random() * 2) - 1);
                        const r = Math.cbrt(Math.random());
                        bx = r * Math.sin(ph) * Math.cos(th) * 7;
                        by = r * Math.cos(ph) * 2 - 4.5;
                        bz = r * Math.sin(ph) * Math.sin(th) * 3.5;
                    } else if (p < 0.85) {
                        const th = Math.random() * Math.PI * 2;
                        const ph = Math.acos((Math.random() * 2) - 1);
                        const r = Math.cbrt(Math.random());
                        bx = r * Math.sin(ph) * Math.cos(th) * 4;
                        by = r * Math.cos(ph) * 4.5;
                        bz = r * Math.sin(ph) * Math.sin(th) * 2.5;
                    } else {
                        const th = Math.random() * Math.PI * 2;
                        const ph = Math.acos((Math.random() * 2) - 1);
                        const r = Math.cbrt(Math.random());
                        bx = r * Math.sin(ph) * Math.cos(th) * 2;
                        by = r * Math.cos(ph) * 2.5 + 6;
                        bz = r * Math.sin(ph) * Math.sin(th) * 2;
                    }
                    this.targetPositions[i * 3] = bx;
                    this.targetPositions[i * 3 + 1] = by;
                    this.targetPositions[i * 3 + 2] = bz;
                }
            },
            fireworks: () => {
                const centers = [[0, 3, 0], [-6, 7, -3], [5, 6, 4], [-7, 0, 5], [7, 1, -4]];
                for (let i = 0; i < this.particleCount; i++) {
                    const center = centers[Math.floor(Math.random() * centers.length)];
                    const theta = Math.random() * Math.PI * 2;
                    const phi = Math.acos((Math.random() * 2) - 1);
                    
                    let r;
                    const type = Math.random();
                    if (type < 0.2) r = 4.5;
                    else if (type < 0.5) r = 3.0;
                    else r = Math.random() * 5; 
                    
                    this.targetPositions[i * 3] = center[0] + r * Math.sin(phi) * Math.cos(theta);
                    this.targetPositions[i * 3 + 1] = center[1] + r * Math.cos(phi) - (type>0.5 ? Math.random()*3 : 0);
                    this.targetPositions[i * 3 + 2] = center[2] + r * Math.sin(phi) * Math.sin(theta);
                }
            }
        };
    }
    
    setShape(template) {
        if (this.shapes[template]) {
            this.shapes[template]();
            for (let i = 0; i < this.particleCount * 3; i++) {
                this.startPositions[i] = this.targetPositions[i];
            }
        }
    }
    
    setColor(hexColor) {
        const newColor = new THREE.Color(hexColor);
        const colorArray = this.geometry.attributes.color.array;
        for (let i = 0; i < this.particleCount; i++) {
            colorArray[i * 3] = newColor.r;
            colorArray[i * 3 + 1] = newColor.g;
            colorArray[i * 3 + 2] = newColor.b;
        }
        this.geometry.attributes.color.needsUpdate = true;
    }
    
    update(time, tension, handsDetected) {
        let pulse = 1.0;
        if (!handsDetected) {
            pulse = 1.0 + Math.sin(time * 2.0) * 0.05;
        }

        const scaleFactor = 0.5 + (tension * 1.0);
        const finalScale = scaleFactor * pulse;
        const scatterPower = Math.max(0, 0.2 - tension) * 0.5;

        const posAttribute = this.geometry.attributes.position;
        const positionsArr = posAttribute.array;

        for (let i = 0; i < this.particleCount; i++) {
            const px = this.startPositions[i * 3];
            const py = this.startPositions[i * 3 + 1];
            const pz = this.startPositions[i * 3 + 2];
            
            let ex = px * finalScale;
            let ey = py * finalScale;
            let ez = pz * finalScale;
            
            if (scatterPower > 0.01) {
                ex += (Math.random() - 0.5) * scatterPower * 20;
                ey += (Math.random() - 0.5) * scatterPower * 20;
                ez += (Math.random() - 0.5) * scatterPower * 20;
            }
            
            this.currentPositions[i * 3] += (ex - this.currentPositions[i * 3]) * 0.08;
            this.currentPositions[i * 3 + 1] += (ey - this.currentPositions[i * 3 + 1]) * 0.08;
            this.currentPositions[i * 3 + 2] += (ez - this.currentPositions[i * 3 + 2]) * 0.08;
            
            const jitter = 0.02;
            this.currentPositions[i * 3] += (Math.random() - 0.5) * jitter;
            this.currentPositions[i * 3 + 1] += (Math.random() - 0.5) * jitter;
            this.currentPositions[i * 3 + 2] += (Math.random() - 0.5) * jitter;
            
            positionsArr[i * 3] = this.currentPositions[i * 3];
            positionsArr[i * 3 + 1] = this.currentPositions[i * 3 + 1];
            positionsArr[i * 3 + 2] = this.currentPositions[i * 3 + 2];
        }
        
        posAttribute.needsUpdate = true;
    }
}
