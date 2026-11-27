/**
 * AEGIX - Real YOLO AI Inference & FastAPI Integration Contracts
 * Defines standard data structures for receiving real-time detection payloads
 * from an external FastAPI Python server running YOLO models (e.g. YOLOv8/YOLOv11).
 */

export type YoloTargetClass = 'Person' | 'Helmet' | 'Safety Vest';

export interface YoloDetection {
  id: string;
  class_name: YoloTargetClass | string;
  confidence: number; // 0.0 - 1.0 or 0 - 100
  // Normalized bounding box [x, y, width, height] (percentage 0-100 or ratio 0-1)
  bbox: [number, number, number, number];
  is_compliant?: boolean;
  violation_reason?: string;
  worker_id?: string;
  track_id?: number;
}

export interface YoloFrameResponse {
  camera_id: string;
  timestamp: string | number;
  inference_time_ms: number;
  model_name: string;
  fps: number;
  status: 'active' | 'standby' | 'disconnected' | 'processing';
  detections: YoloDetection[];
  violations_count: number;
  counts_by_class: {
    person: number;
    helmet: number;
    safety_vest: number;
  };
}

export interface YoloIntegrationSpecs {
  fastApiEndpoint: string;
  wsEndpoint: string;
  confidenceThreshold: number; // default: 0.70 (70%)
  iouThreshold: number; // default: 0.45
  targetClasses: YoloTargetClass[];
  isDemoMode: boolean;
}
