export interface Project {
  id: string;
  title: string;
  description: string;
  category: string;
  tech_stack: string[];
  image_url: string | null;
  demo_url: string | null;
  github_url: string | null;
  created_at: string;
}

export interface Certificate {
  id: string;
  title: string;
  organizer: string;
  year: string;
  image_url: string;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  created_at: string;
}

export interface GuestbookEntry {
  id: string;
  name: string;
  message: string;
  created_at: string;
}

export type ProjectInput = Omit<Project, "id" | "created_at">;
export type CertificateInput = Omit<Certificate, "id" | "created_at">;
export type ContactMessageInput = Omit<ContactMessage, "id" | "created_at">;
