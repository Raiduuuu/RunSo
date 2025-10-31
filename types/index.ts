export interface UserProfile {
  id: string;
  name: string;
  age: number;
  photos: string[];
  bio: string;
  location: {
    lat: number;
    lng: number;
    city: string;
  };
  runningStats: {
    avgPace: string; // "5:30/km"
    weeklyDistance: number; // km
    preferredDistance: string; // "5K", "10K", "Half", "Marathon"
    runningLevel: "Beginner" | "Intermediate" | "Advanced" | "Elite";
  };
  preferences: {
    distanceRange: number; // km radius
    ageRange: [number, number];
    runningLevel: ("Beginner" | "Intermediate" | "Advanced" | "Elite")[];
  };
  createdAt: Date;
}

export interface Activity {
  id: string;
  userId: string;
  type: "run" | "walk" | "hike";
  distance: number; // km
  duration: number; // seconds
  pace: string; // "5:30/km"
  date: Date;
  route?: { lat: number; lng: number }[];
  photos?: string[];
  title?: string;
  description?: string;
  likes: string[]; // user IDs who liked
  comments: Comment[];
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  userPhoto: string;
  content: string;
  createdAt: Date;
}

export interface Match {
  id: string;
  users: [string, string];
  matchedAt: Date;
  status: "active" | "blocked";
  lastMessage?: Message;
}

export interface Message {
  id: string;
  matchId: string;
  senderId: string;
  content: string;
  sentAt: Date;
  read: boolean;
}

export interface SwipeAction {
  userId: string;
  targetUserId: string;
  action: "like" | "pass";
  timestamp: Date;
}

export type NotificationType =
  | "new_match"
  | "new_message"
  | "activity_like"
  | "activity_comment"
  | "run_invitation";

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
}
