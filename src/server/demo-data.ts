import type { User, WorkerRecord, Incident } from '../types';

export const demoUsers: User[] = [
  {
    "id": "usr-worker-1",
    "username": "john.mercer",
    "name": "John Mercer",
    "email": "worker@aegix.local",
    "role": "worker",
    "requestedRole": "worker",
    "accountStatus": "approved",
    "workerId": "W-1042",
    "department": "Heavy Fabrication",
    "assignedZone": "Zone A - Heavy Fabrication",
    "createdAt": "2026-02-01T07:15:00Z"
  },
  {
    "id": "usr-worker-2",
    "username": "tariq.almansoor",
    "name": "Tariq Al-Mansoor",
    "email": "tariq@aegix.local",
    "role": "worker",
    "requestedRole": "worker",
    "accountStatus": "approved",
    "workerId": "W-1088",
    "department": "Chemical Processing",
    "assignedZone": "Zone C - Chemical Processing",
    "createdAt": "2026-02-10T11:00:00Z"
  }
];

export const demoWorkers: WorkerRecord[] = [
  {
    "id": "w-rec-1",
    "workerId": "W-1042",
    "name": "John Mercer",
    "email": "worker@aegix.local",
    "department": "Heavy Fabrication",
    "assignedZone": "Zone A - Heavy Fabrication",
    "accountStatus": "approved",
    "badgeId": "BADGE-7741-A",
    "badgeStatus": "online",
    "badgeBattery": 86,
    "lastSyncTime": "2 seconds ago",
    "activeViolationsCount": 1,
    "totalAlertsCount": 4
  },
  {
    "id": "w-rec-2",
    "workerId": "W-1088",
    "name": "Tariq Al-Mansoor",
    "email": "tariq@aegix.local",
    "department": "Chemical Processing",
    "assignedZone": "Zone C - Chemical Processing",
    "accountStatus": "approved",
    "badgeId": "BADGE-8812-C",
    "badgeStatus": "online",
    "badgeBattery": 64,
    "lastSyncTime": "4 seconds ago",
    "activeViolationsCount": 1,
    "totalAlertsCount": 2
  }
];

export const demoAlerts: Incident[] = [
  {
    "id": "INC-2026-0891",
    "timestamp": "2026-10-29 08:34:12",
    "timestampMs": 1795553437822,
    "type": "missing_helmet",
    "cameraName": "Fabrication Bay A - Overhead North",
    "cameraId": "CAM-01",
    "zone": "Zone A - Heavy Fabrication",
    "aiConfidence": 94,
    "severity": "high",
    "reviewStatus": "pending_review",
    "reviewerNotes": "",
    "workerId": "W-1042",
    "workerName": "John Mercer",
    "isReliableIdentity": true,
    "badgeStatus": "received_by_badge",
    "badgeDeliveredAt": "2026-10-29 08:34:14",
    "isDuplicate": false,
    "duplicateCount": 0,
    "ruleEvaluated": "RULE-PPE-01: Hard hat required within 5m overhead crane path",
    "recommendedAction": "Don certified industrial hard hat immediately. Avoid overhead hook clearance zone.",
    "boundingBoxes": [
      {
        "id": "b1",
        "label": "Worker: John Mercer (W-1042)",
        "confidence": 96,
        "x": 38,
        "y": 32,
        "width": 22,
        "height": 58,
        "compliant": false,
        "type": "person"
      },
      {
        "id": "b2",
        "label": "Missing Helmet (Bare Head)",
        "confidence": 94,
        "x": 44,
        "y": 32,
        "width": 10,
        "height": 14,
        "compliant": false,
        "type": "helmet"
      },
      {
        "id": "b3",
        "label": "Safety Vest Compliant",
        "confidence": 98,
        "x": 40,
        "y": 46,
        "width": 18,
        "height": 26,
        "compliant": true,
        "type": "vest"
      }
    ]
  },
  {
    "id": "INC-2026-0889",
    "timestamp": "2026-10-29 07:55:18",
    "timestampMs": 1795551097822,
    "type": "fall_detected",
    "cameraName": "Chemical Loading Dock East",
    "cameraId": "CAM-03",
    "zone": "Zone C - Chemical Processing",
    "aiConfidence": 89,
    "severity": "critical",
    "reviewStatus": "confirmed",
    "reviewerNotes": "Worker tripped on solvent hose bundle. First aid dispatched; minor bruise reported. Floor ducting requested.",
    "reviewedBy": "David Vance (Admin)",
    "reviewedAt": "2026-10-29 07:57:00",
    "workerId": "W-1088",
    "workerName": "Tariq Al-Mansoor",
    "isReliableIdentity": true,
    "badgeStatus": "acknowledged",
    "badgeDeliveredAt": "2026-10-29 07:55:20",
    "badgeAcknowledgedAt": "2026-10-29 07:56:45",
    "isDuplicate": false,
    "duplicateCount": 0,
    "ruleEvaluated": "RULE-FALL-01: Rapid descent trajectory and horizontal floor position > 2.5s",
    "recommendedAction": "Dispatch immediate medical/safety responder to Chemical Loading Dock East.",
    "boundingBoxes": [
      {
        "id": "b6",
        "label": "Recumbent Person Detected",
        "confidence": 89,
        "x": 42,
        "y": 55,
        "width": 36,
        "height": 28,
        "compliant": false,
        "type": "fall"
      }
    ]
  },
  {
    "id": "INC-2026-0887",
    "timestamp": "2026-10-29 06:45:22",
    "timestampMs": 1795546897822,
    "type": "missing_gloves",
    "cameraName": "Fabrication Bay A - Overhead North",
    "cameraId": "CAM-01",
    "zone": "Zone A - Heavy Fabrication",
    "aiConfidence": 78,
    "severity": "medium",
    "reviewStatus": "marked_followup",
    "reviewerNotes": "Worker was operating touchscreen calibration console where gloves must be briefly removed per SOP. Review SOP with team.",
    "reviewedBy": "David Vance (Admin)",
    "reviewedAt": "2026-10-29 07:05:00",
    "workerId": "W-1042",
    "workerName": "John Mercer",
    "isReliableIdentity": true,
    "badgeStatus": "received_by_badge",
    "badgeDeliveredAt": "2026-10-29 06:45:25",
    "isDuplicate": false,
    "duplicateCount": 0,
    "ruleEvaluated": "RULE-PPE-04: Cut-resistant gloves mandatory near sheet metal shear edge",
    "recommendedAction": "Wear EN 388 rated protective cut-resistant gloves.",
    "boundingBoxes": [
      {
        "id": "b8",
        "label": "Exposed Hands at Shear Edge",
        "confidence": 78,
        "x": 45,
        "y": 48,
        "width": 14,
        "height": 18,
        "compliant": false,
        "type": "person"
      }
    ]
  }
];
