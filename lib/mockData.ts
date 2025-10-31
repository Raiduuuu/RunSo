import { UserProfile, Activity } from "@/types";

export const mockUsers: UserProfile[] = [
  {
    id: "1",
    name: "Sarah",
    age: 26,
    photos: [
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400",
    ],
    bio: "Morning runner 🌅 Marathon chaser. Coffee addict. Let's run and grab coffee?",
    location: {
      lat: 40.7128,
      lng: -74.006,
      city: "New York",
    },
    runningStats: {
      avgPace: "5:30/km",
      weeklyDistance: 45,
      preferredDistance: "Half Marathon",
      runningLevel: "Advanced",
    },
    preferences: {
      distanceRange: 10,
      ageRange: [24, 35],
      runningLevel: ["Intermediate", "Advanced"],
    },
    createdAt: new Date(),
  },
  {
    id: "2",
    name: "Alex",
    age: 29,
    photos: [
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    ],
    bio: "Trail runner 🏔️ 10K enthusiast. Looking for running buddies to explore new routes!",
    location: {
      lat: 40.7589,
      lng: -73.9851,
      city: "New York",
    },
    runningStats: {
      avgPace: "6:00/km",
      weeklyDistance: 30,
      preferredDistance: "10K",
      runningLevel: "Intermediate",
    },
    preferences: {
      distanceRange: 15,
      ageRange: [25, 35],
      runningLevel: ["Beginner", "Intermediate", "Advanced"],
    },
    createdAt: new Date(),
  },
  {
    id: "3",
    name: "Emma",
    age: 24,
    photos: [
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400",
    ],
    bio: "5K speedster ⚡ Just getting into running. Love sunset runs by the water!",
    location: {
      lat: 40.7489,
      lng: -73.9680,
      city: "New York",
    },
    runningStats: {
      avgPace: "6:30/km",
      weeklyDistance: 20,
      preferredDistance: "5K",
      runningLevel: "Beginner",
    },
    preferences: {
      distanceRange: 8,
      ageRange: [22, 30],
      runningLevel: ["Beginner", "Intermediate"],
    },
    createdAt: new Date(),
  },
  {
    id: "4",
    name: "Michael",
    age: 32,
    photos: [
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400",
    ],
    bio: "Ultra runner 💪 Training for my first 100K. Always down for long slow runs!",
    location: {
      lat: 40.7282,
      lng: -73.7949,
      city: "New York",
    },
    runningStats: {
      avgPace: "6:15/km",
      weeklyDistance: 80,
      preferredDistance: "Marathon",
      runningLevel: "Elite",
    },
    preferences: {
      distanceRange: 20,
      ageRange: [28, 40],
      runningLevel: ["Advanced", "Elite"],
    },
    createdAt: new Date(),
  },
  {
    id: "5",
    name: "Jessica",
    age: 27,
    photos: [
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400",
    ],
    bio: "Park runner 🌳 Love Central Park loops. Music lover. Let's vibe and run!",
    location: {
      lat: 40.7829,
      lng: -73.9654,
      city: "New York",
    },
    runningStats: {
      avgPace: "5:45/km",
      weeklyDistance: 35,
      preferredDistance: "10K",
      runningLevel: "Intermediate",
    },
    preferences: {
      distanceRange: 12,
      ageRange: [24, 32],
      runningLevel: ["Intermediate", "Advanced"],
    },
    createdAt: new Date(),
  },
];

export const mockActivities: Activity[] = [
  {
    id: "a1",
    userId: "1",
    type: "run",
    distance: 10.5,
    duration: 3300, // 55 minutes
    pace: "5:15/km",
    date: new Date(Date.now() - 86400000), // Yesterday
    title: "Morning Half Marathon Prep",
    description: "Feeling strong! Beautiful sunrise run 🌅",
    likes: ["2", "3"],
    comments: [
      {
        id: "c1",
        userId: "2",
        userName: "Alex",
        userPhoto:
          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
        content: "Amazing pace! 🔥",
        createdAt: new Date(Date.now() - 82800000),
      },
    ],
  },
  {
    id: "a2",
    userId: "2",
    type: "run",
    distance: 8.2,
    duration: 2952, // 49 minutes
    pace: "6:00/km",
    date: new Date(Date.now() - 172800000), // 2 days ago
    title: "Trail Running Adventure",
    description: "Discovered a new trail! 🏔️",
    likes: ["1", "4", "5"],
    comments: [],
  },
  {
    id: "a3",
    userId: "3",
    type: "run",
    distance: 5.0,
    duration: 1950, // 32.5 minutes
    pace: "6:30/km",
    date: new Date(Date.now() - 259200000), // 3 days ago
    title: "Sunset 5K",
    description: "Perfect evening for a run! 🌇",
    likes: ["1", "2"],
    comments: [],
  },
];

export const currentMockUser: UserProfile = {
  id: "current",
  name: "You",
  age: 28,
  photos: ["https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400"],
  bio: "Running enthusiast looking for workout partners!",
  location: {
    lat: 40.7580,
    lng: -73.9855,
    city: "New York",
  },
  runningStats: {
    avgPace: "5:50/km",
    weeklyDistance: 40,
    preferredDistance: "10K",
    runningLevel: "Intermediate",
  },
  preferences: {
    distanceRange: 15,
    ageRange: [24, 35],
    runningLevel: ["Beginner", "Intermediate", "Advanced"],
  },
  createdAt: new Date(),
};
