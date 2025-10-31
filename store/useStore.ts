import { create } from "zustand";
import {
  UserProfile,
  Activity,
  Match,
  Message,
  Notification,
  SwipeAction,
} from "@/types";

interface AppState {
  // Current user
  currentUser: UserProfile | null;
  setCurrentUser: (user: UserProfile | null) => void;

  // Users for swiping
  swipeUsers: UserProfile[];
  setSwipeUsers: (users: UserProfile[]) => void;
  removeSwipeUser: (userId: string) => void;

  // Swipe actions
  swipeActions: SwipeAction[];
  addSwipeAction: (action: SwipeAction) => void;

  // Matches
  matches: Match[];
  setMatches: (matches: Match[]) => void;
  addMatch: (match: Match) => void;

  // Messages
  messages: { [matchId: string]: Message[] };
  setMessages: (matchId: string, messages: Message[]) => void;
  addMessage: (message: Message) => void;

  // Activities
  activities: Activity[];
  setActivities: (activities: Activity[]) => void;
  addActivity: (activity: Activity) => void;
  likeActivity: (activityId: string, userId: string) => void;

  // Notifications
  notifications: Notification[];
  setNotifications: (notifications: Notification[]) => void;
  addNotification: (notification: Notification) => void;
  markNotificationRead: (notificationId: string) => void;
}

export const useStore = create<AppState>((set) => ({
  // Current user
  currentUser: null,
  setCurrentUser: (user) => set({ currentUser: user }),

  // Swipe users
  swipeUsers: [],
  setSwipeUsers: (users) => set({ swipeUsers: users }),
  removeSwipeUser: (userId) =>
    set((state) => ({
      swipeUsers: state.swipeUsers.filter((user) => user.id !== userId),
    })),

  // Swipe actions
  swipeActions: [],
  addSwipeAction: (action) =>
    set((state) => ({
      swipeActions: [...state.swipeActions, action],
    })),

  // Matches
  matches: [],
  setMatches: (matches) => set({ matches }),
  addMatch: (match) =>
    set((state) => ({
      matches: [...state.matches, match],
    })),

  // Messages
  messages: {},
  setMessages: (matchId, messages) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [matchId]: messages,
      },
    })),
  addMessage: (message) =>
    set((state) => ({
      messages: {
        ...state.messages,
        [message.matchId]: [
          ...(state.messages[message.matchId] || []),
          message,
        ],
      },
    })),

  // Activities
  activities: [],
  setActivities: (activities) => set({ activities }),
  addActivity: (activity) =>
    set((state) => ({
      activities: [activity, ...state.activities],
    })),
  likeActivity: (activityId, userId) =>
    set((state) => ({
      activities: state.activities.map((activity) =>
        activity.id === activityId
          ? {
              ...activity,
              likes: activity.likes.includes(userId)
                ? activity.likes.filter((id) => id !== userId)
                : [...activity.likes, userId],
            }
          : activity
      ),
    })),

  // Notifications
  notifications: [],
  setNotifications: (notifications) => set({ notifications }),
  addNotification: (notification) =>
    set((state) => ({
      notifications: [notification, ...state.notifications],
    })),
  markNotificationRead: (notificationId) =>
    set((state) => ({
      notifications: state.notifications.map((notif) =>
        notif.id === notificationId ? { ...notif, read: true } : notif
      ),
    })),
}));
