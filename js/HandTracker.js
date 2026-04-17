export default class HandTracker {
    constructor(videoElementId, statusElementId) {
        this.videoElement = document.getElementById(videoElementId);
        this.statusElement = document.getElementById(statusElementId);
        
        this.targetTension = 0.5;
        this.currentTension = 0.5;
        this.handsDetected = false;
        
        this.init();
    }
    
    init() {
        if (!window.Hands || !window.Camera) {
            console.error("MediaPipe scripts not found! Please ensure they are loaded in index.html.");
            this.updateStatus("External scripts missing.", "#ef4444");
            return;
        }

        const hands = new window.Hands({
            locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
        });

        hands.setOptions({
            maxNumHands: 2,
            modelComplexity: 1,
            minDetectionConfidence: 0.5,
            minTrackingConfidence: 0.5
        });

        hands.onResults(this.onResults.bind(this));

        const mpCamera = new window.Camera(this.videoElement, {
            onFrame: async () => {
                await hands.send({ image: this.videoElement });
            },
            width: 640,
            height: 480
        });

        mpCamera.start()
            .then(() => {
                this.updateStatus("Camera Ready. Show Hand.", "#4ade80");
            })
            .catch(err => {
                console.error(err);
                this.updateStatus("Webcam access denied.", "#ef4444");
            });
    }

    onResults(results) {
        if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
            this.handsDetected = true;
            this.updateStatus("Hand Tracking Active", "#4ade80");
            
            let totalTension = 0;
            for (const landmarks of results.multiHandLandmarks) {
                const palm = landmarks[0];
                const tips = [landmarks[8], landmarks[12], landmarks[16], landmarks[20]];
                let avgDist = 0;
                tips.forEach(tip => {
                    const dx = tip.x - palm.x;
                    const dy = tip.y - palm.y;
                    const dz = tip.z - palm.z;
                    avgDist += Math.sqrt(dx*dx + dy*dy + dz*dz);
                });
                avgDist /= tips.length;
                
                let tension = (avgDist - 0.1) / 0.35;
                tension = Math.max(0, Math.min(1, tension));
                totalTension += tension;
            }
            this.targetTension = totalTension / results.multiHandLandmarks.length;
        } else {
            this.handsDetected = false;
            this.updateStatus("Waiting for hands...", "#fbbf24");
            this.targetTension = 0.5; // Neutral tone
        }
    }
    
    updateStatus(message, color) {
        if(this.statusElement) {
            this.statusElement.textContent = message;
            this.statusElement.style.color = color;
        }
    }
    
    getSmoothedTension() {
        this.currentTension += (this.targetTension - this.currentTension) * 0.1;
        return this.currentTension;
    }
    
    isHandDetected() {
        return this.handsDetected;
    }
}
