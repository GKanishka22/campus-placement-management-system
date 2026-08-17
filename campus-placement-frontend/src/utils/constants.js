export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api';

export const STORAGE_KEYS = {
  TOKEN: 'cpms_token',
  USER: 'cpms_user',
};

export const ROLES = {
  STUDENT: 'ROLE_STUDENT',
  ADMIN: 'ROLE_ADMIN',
};

export const APPLICATION_STATUSES = [
  'APPLIED',
  'ONLINE_ASSESSMENT',
  'TECHNICAL_INTERVIEW',
  'HR_INTERVIEW',
  'OFFER_RECEIVED',
  'REJECTED',
];

export const STATUS_LABELS = {
  APPLIED: 'Applied',
  ONLINE_ASSESSMENT: 'Online Assessment',
  TECHNICAL_INTERVIEW: 'Technical Interview',
  HR_INTERVIEW: 'HR Interview',
  OFFER_RECEIVED: 'Offer Received',
  REJECTED: 'Rejected',
};

// The linear pipeline a "normal" application progresses through.
// REJECTED can happen at any stage, so it's handled separately in the UI.
export const PIPELINE_STAGES = [
  'APPLIED',
  'ONLINE_ASSESSMENT',
  'TECHNICAL_INTERVIEW',
  'HR_INTERVIEW',
  'OFFER_RECEIVED',
];
