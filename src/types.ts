export interface Member {
  id: string;
  name: string;
  role: string;
  imageUrl?: string;
  bio?: string;
  email?: string;
  phone?: string;
  order?: number;
}

export interface ClubEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  imageUrl?: string;
  isUpcoming: boolean;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  title?: string;
  imageUrl: string;
  description?: string;
  category?: string;
  createdAt: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  impact?: string;
  category?: string;
  createdAt: string;
}

export interface ClubStats {
  peopleServed: string;
  volunteers: string;
  volunteerHours: string;
  fundsDonated: string;
  donations: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date?: string;
  createdAt: string;
}

export interface Officer {
  id: string;
  name: string;
  role: string;
  imageUrl?: string;
  year?: string;
  createdAt: string;
}
