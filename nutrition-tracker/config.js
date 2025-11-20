const CAMERA_CONFIG = {
    facingMode: 'environment',
    maxWidth: 1280,
    maxHeight: 720,
    frameRate: 30
};

const DETECTION_CONFIG = { 
    modelType: 'mobilenet',
    mobilenet: {
        version: 2,
        alpha: 1.0,
        topK: 5
    },
    threshold: 0.5,
    maxDetections: 10,
    useRealTimeDetection: true,
    drawBoundingBoxes: true,
    drawLabels: true,
    confidenceColors: {
        high: '#4CAF50',
        medium: '#FF9800',
        low: '#F44336'
    }
};

initializeNutritionix();