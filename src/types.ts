/**
 * Types and Interfaces for Suddy's Law Associates
 */

export interface Testimonial {
  name: string;
  text: string;
  role?: string;
}

export interface PracticeArea {
  id: string;
  title: string;
  body: string;
}

export interface ServiceBullet {
  id: string;
  text: string;
}

export interface ConsultationRequest {
  fullName: string;
  email: string;
  phone: string;
  practiceArea: string;
  message: string;
  preferredDate: string;
  preferredTime: "morning" | "afternoon" | "evening";
}
