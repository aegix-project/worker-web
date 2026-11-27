/**
 * AEGIX - Domain Type Definitions
 */

export type UserRole = 'admin' | 'safety_officer' | 'worker';

export type AccountStatus = 
  | 'approved' 
  | 'pending_approval' 
  | 'pending_verification' 
  | 'rejected' 
  | 'suspended';

export interface User {
  id: string;
  username?: string;
  name: string;
  email: string;
  role: UserRole;
  requestedRole: UserRole;
  accountStatus: AccountStatus;
  workerId?: string;
  department: string;
  assignedZone: string;
  approvalCode?: string;
  rejectionReason?: string;
  createdAt: string;
}

export type ViolationType = 
  | 'missing_helmet' 
  | 'missing_vest' 
  | 'missing_gloves' 
  | 'missing_footwear' 
  | 'restricted_zone_entry' 
  | 'fall_detected';

export type SeverityLevel = 'critical' | 'high' | 'medium' | 'low';

export type ReviewStatus = 'pending_review' | 'confirmed' | 'rejected' | 'marked_followup';

export type BadgeAlertStatus = 
  | 'not_sent' 
  | 'sent' 
  | 'received_by_badge' 
  | 'acknowledged' 
  | 'delivery_failed' 
  | 'status_unknown';

export type StreamStatus = 
  | 'connected_streaming' 
  | 'connected_no_frames' 
  | 'disconnected' 
  | 'ai_unavailable';

export interface BoundingBox {
  id: string;
  label: string;
  confidence: number;
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  width: number; // percentage 0-100
  height: number; // percentage 0-100
  compliant: boolean;
  type?: 'person' | 'helmet' | 'vest' | 'zone' | 'fall';
}

export interface Incident {
  id: string;
  timestamp: string; // ISO string or formatted
  timestampMs: number;
  type: ViolationType;
  cameraName: string;
  cameraId: string;
  zone: string;
  aiConfidence: number; // e.g. 94 (%)
  severity: SeverityLevel;
  reviewStatus: ReviewStatus;
  reviewerNotes?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  workerId?: string; // reliably identified
  workerName?: string;
  isReliableIdentity: boolean;
  badgeStatus: BadgeAlertStatus;
  badgeDeliveredAt?: string;
  badgeAcknowledgedAt?: string;
  isDuplicate: boolean;
  duplicateCount: number;
  ruleEvaluated: string;
  recommendedAction: string;
  boundingBoxes: BoundingBox[];
}

export interface CameraStream {
  id: string;
  name: string;
  zone: string;
  locationDetails: string;
  streamStatus: StreamStatus;
  aiProcessingActive: boolean;
  fps: number;
  resolution: string;
  lastFrameTimestamp: string;
  detectionCountToday: number;
  isRestrictedZone: boolean;
  restrictedZoneName?: string;
}

export interface WorkerRecord {
  id: string;
  workerId: string;
  name: string;
  email: string;
  department: string;
  assignedZone: string;
  accountStatus: AccountStatus;
  badgeId: string;
  badgeStatus: 'online' | 'offline' | 'charging' | 'low_battery';
  badgeBattery: number; // percentage
  lastSyncTime: string;
  activeViolationsCount: number;
  totalAlertsCount: number;
}

export interface AuditLogItem {
  id: string;
  timestamp: string;
  actor: string;
  actorRole: string;
  action: string;
  target: string;
  details: string;
  category: 'auth' | 'review' | 'camera' | 'badge' | 'settings';
  severity: 'info' | 'warning' | 'critical';
}

export interface SafetyRuleConfig {
  confidenceThreshold: number; // e.g. 75%
  deduplicationWindowSeconds: number; // e.g. 15s
  autoAlertOnCritical: boolean;
  alertHighSeverityImmediate: boolean;
  vibrationDurationMs: number;
  buzzerEnabled: boolean;
}
