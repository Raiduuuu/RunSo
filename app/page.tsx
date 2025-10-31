"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-light via-secondary to-accent">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 drop-shadow-lg">
            RunSo
          </h1>
          <p className="text-2xl md:text-3xl text-white/90 mb-4">
            🏃‍♂️ Run. Match. Vibe. Connect. 💕
          </p>
          <p className="text-xl text-white/80 mb-8">
            If Tinder and Strava had a kid ✌️
          </p>

          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <Link
              href="/signup"
              className="px-8 py-4 bg-white text-primary font-bold rounded-full text-xl hover:scale-105 transition-transform shadow-lg"
            >
              Start Running Together
            </Link>
            <Link
              href="/swipe"
              className="px-8 py-4 bg-primary text-white font-bold rounded-full text-xl hover:scale-105 transition-transform shadow-lg"
            >
              Start Swiping
            </Link>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
            <div className="text-5xl mb-4">💘</div>
            <h3 className="text-2xl font-bold mb-3 text-gray-800">
              Swipe & Match
            </h3>
            <p className="text-gray-600">
              Find runners who match your pace, distance, and vibes. Swipe right
              to connect.
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
            <div className="text-5xl mb-4">🏃‍♀️</div>
            <h3 className="text-2xl font-bold mb-3 text-gray-800">
              Track Together
            </h3>
            <p className="text-gray-600">
              Share your runs, compete on leaderboards, and celebrate PRs with
              your matches.
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
            <div className="text-5xl mb-4">🌟</div>
            <h3 className="text-2xl font-bold mb-3 text-gray-800">
              Build Community
            </h3>
            <p className="text-gray-600">
              Chat, plan group runs, and build lasting connections with fellow
              runners.
            </p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-white/90 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
            <div className="grid grid-cols-3 gap-8">
              <div>
                <div className="text-4xl font-bold text-primary mb-2">10K+</div>
                <div className="text-gray-600">Active Runners</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-secondary mb-2">
                  500K+
                </div>
                <div className="text-gray-600">Runs Tracked</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-accent-dark mb-2">
                  5K+
                </div>
                <div className="text-gray-600">Matches Made</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
