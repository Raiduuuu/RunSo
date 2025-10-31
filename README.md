# RunSo 🏃‍♂️💕

> If Tinder and Strava had a kid ✌️🙃

**Run. Match. Vibe. Connect.**

A social running app that combines the matching mechanics of Tinder with the activity tracking of Strava. Find running partners who match your pace, distance, and vibes!

## Features

### 🔥 Core Features
- **Swipe & Match**: Tinder-style swiping to find compatible running partners
- **Running Profiles**: Showcase your pace, distance preferences, and running level
- **Activity Feed**: Share your runs and engage with the community (Strava-style)
- **Real-time Matching**: Get instant matches with runners nearby
- **Chat System**: Message your matches and plan runs together

### 📊 Profile Stats
- Average pace tracking
- Weekly distance goals
- Preferred race distances (5K, 10K, Half, Marathon)
- Running level (Beginner → Elite)
- Location-based matching

### 💬 Social Features
- Like and comment on activities
- Match notifications
- Activity sharing
- Chat with matches

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **UI Components**: Custom React components

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
git clone https://github.com/Raiduuuu/RunSo.git
cd RunSo
```

2. Install dependencies
```bash
npm install
# or
yarn install
```

3. Run the development server
```bash
npm run dev
# or
yarn dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
RunSo/
├── app/                    # Next.js app directory
│   ├── activity/          # Activity feed page
│   ├── matches/           # Matches & chat page
│   ├── profile/           # User profile page
│   ├── signup/            # Signup flow
│   ├── swipe/             # Main swipe interface
│   └── page.tsx           # Landing page
├── components/            # React components
│   └── SwipeCard.tsx      # Swipeable card component
├── store/                 # Zustand state management
│   └── useStore.ts        # Global app state
├── types/                 # TypeScript types
│   └── index.ts           # Type definitions
└── lib/                   # Utilities
    └── mockData.ts        # Mock data for demo
```

## Pages

- **`/`** - Landing page with feature overview
- **`/signup`** - Multi-step signup flow
- **`/swipe`** - Main swipe interface for matching
- **`/matches`** - View and chat with matches
- **`/activity`** - Social activity feed
- **`/profile`** - User profile and settings

## Development Roadmap

### Phase 1: MVP (Current) ✅
- [x] User profiles with running stats
- [x] Swipe interface
- [x] Match system
- [x] Basic chat UI
- [x] Activity feed
- [x] Responsive design

### Phase 2: Enhanced Features 🚧
- [ ] Real backend integration
- [ ] GPS route tracking
- [ ] Strava API integration
- [ ] Push notifications
- [ ] Group runs
- [ ] Running challenges
- [ ] Video profiles

### Phase 3: Community 🔮
- [ ] Running events
- [ ] Leaderboards
- [ ] Achievement badges
- [ ] Running clubs
- [ ] Race recommendations

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for learning or building your own app!

## Contact

Built with ❤️ for the running community

---

**Let's run together! 🏃‍♀️🏃‍♂️**
