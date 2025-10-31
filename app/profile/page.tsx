"use client";

import { useEffect } from "react";
import { useStore } from "@/store/useStore";
import { currentMockUser } from "@/lib/mockData";
import Link from "next/link";

export default function ProfilePage() {
  const { currentUser, setCurrentUser } = useStore();

  useEffect(() => {
    if (!currentUser) {
      setCurrentUser(currentMockUser);
    }
  }, []);

  if (!currentUser) {
    return <div>Loading...</div>;
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-light via-secondary to-accent">
      {/* Header */}
      <div className="container mx-auto px-4 py-6">
        <div className="flex justify-between items-center">
          <Link href="/" className="text-3xl font-bold text-white">
            RunSo
          </Link>
          <div className="flex gap-4">
            <Link
              href="/swipe"
              className="px-6 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition"
            >
              💘 Swipe
            </Link>
            <Link
              href="/matches"
              className="px-6 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition"
            >
              💬 Matches
            </Link>
            <Link
              href="/activity"
              className="px-6 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition"
            >
              🏃‍♀️ Activity
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden">
            {/* Profile Header */}
            <div className="relative h-64 bg-gradient-to-br from-primary via-secondary to-accent">
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="flex items-end gap-6">
                  <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-xl">
                    <img
                      src={currentUser.photos[0]}
                      alt={currentUser.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="pb-4">
                    <h1 className="text-4xl font-bold text-white mb-2">
                      {currentUser.name}, {currentUser.age}
                    </h1>
                    <p className="text-white/90 text-lg">
                      📍 {currentUser.location.city}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="p-8 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">About Me</h2>
              <p className="text-gray-700 text-lg">{currentUser.bio}</p>
            </div>

            {/* Running Stats */}
            <div className="p-8 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Running Stats
              </h2>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center p-6 bg-gradient-to-br from-primary-light/20 to-primary/20 rounded-2xl">
                  <div className="text-4xl font-bold text-primary mb-2">
                    {currentUser.runningStats.avgPace}
                  </div>
                  <div className="text-gray-600 font-semibold">
                    Average Pace
                  </div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-secondary-light/20 to-secondary/20 rounded-2xl">
                  <div className="text-4xl font-bold text-secondary mb-2">
                    {currentUser.runningStats.weeklyDistance}km
                  </div>
                  <div className="text-gray-600 font-semibold">
                    Weekly Distance
                  </div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-accent-light/20 to-accent/20 rounded-2xl">
                  <div className="text-4xl font-bold text-accent-dark mb-2">
                    {currentUser.runningStats.preferredDistance}
                  </div>
                  <div className="text-gray-600 font-semibold">
                    Preferred Distance
                  </div>
                </div>
                <div className="text-center p-6 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl">
                  <div className="text-4xl font-bold text-green-700 mb-2">
                    {currentUser.runningStats.runningLevel}
                  </div>
                  <div className="text-gray-600 font-semibold">Level</div>
                </div>
              </div>
            </div>

            {/* Preferences */}
            <div className="p-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Match Preferences
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 font-semibold">
                    Distance Range
                  </span>
                  <span className="text-primary font-bold">
                    {currentUser.preferences.distanceRange}km
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 font-semibold">Age Range</span>
                  <span className="text-primary font-bold">
                    {currentUser.preferences.ageRange[0]} -{" "}
                    {currentUser.preferences.ageRange[1]}
                  </span>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 font-semibold">
                    Running Levels
                  </span>
                  <div className="flex gap-2">
                    {currentUser.preferences.runningLevel.map((level) => (
                      <span
                        key={level}
                        className="px-3 py-1 bg-primary-light/20 text-primary-dark rounded-full text-sm font-semibold"
                      >
                        {level}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Edit Button */}
            <div className="p-8 bg-gray-50">
              <button className="w-full py-4 bg-primary text-white font-bold rounded-full text-lg hover:bg-primary-dark transition">
                Edit Profile
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
