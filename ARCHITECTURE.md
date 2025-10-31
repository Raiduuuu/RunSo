# RunSo Architecture 🏃‍♂️💕

## Concept
Tinder meets Strava. Match runners. Track together.

## Core Features
1. **Swipe & Match** - Like Tinder
2. **Run Tracking** - Like Strava
3. **Profile Vibes** - Stats + Photos
4. **Chat & Meet** - Plan runs together

## Tech Stack
- **Frontend**: Next.js 14 + TypeScript
- **Styling**: Tailwind CSS
- **State**: React Context/Zustand
- **Backend**: API routes (start simple)
- **Data**: Local storage → Database later

## User Journey
1. Create profile (running stats)
2. Swipe on runners nearby
3. Match & chat
4. Track runs together
5. Build running community

## Data Models

### User Profile
```typescript
{
  id: string
  name: string
  age: number
  photos: string[]
  bio: string
  location: { lat: number, lng: number }
  runningStats: {
    avgPace: string // "5:30/km"
    weeklyDistance: number // km
    preferredDistance: string // "5K", "10K", "Half", "Marathon"
    runningLevel: string // "Beginner", "Intermediate", "Advanced"
  }
  preferences: {
    distanceRange: number // km radius
    ageRange: [number, number]
    runningLevel: string[]
  }
}
```

### Activity
```typescript
{
  id: string
  userId: string
  type: "run" | "walk" | "hike"
  distance: number // km
  duration: number // seconds
  pace: string
  date: Date
  route?: { lat: number, lng: number }[]
  photos?: string[]
}
```

### Match
```typescript
{
  id: string
  users: [string, string]
  matchedAt: Date
  status: "active" | "blocked"
}
```

### Message
```typescript
{
  id: string
  matchId: string
  senderId: string
  content: string
  sentAt: Date
  read: boolean
}
```

## Pages Structure
- `/` - Landing page
- `/signup` - Create profile
- `/swipe` - Main swipe interface
- `/matches` - Your matches
- `/chat/[matchId]` - Chat with match
- `/profile` - Your profile
- `/profile/[userId]` - Other user profiles
- `/activity` - Activity feed
- `/track` - Track a run

## MVP Features (Phase 1)
✅ User profiles with running stats
✅ Swipe interface
✅ Match system
✅ Basic chat
✅ Activity feed
✅ Simple run tracking

## Future Features (Phase 2)
- GPS route tracking
- Group runs
- Running challenges
- Integration with Strava API
- Push notifications
- Video profiles
