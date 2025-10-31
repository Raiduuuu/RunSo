"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";
import { currentMockUser, mockUsers } from "@/lib/mockData";
import Link from "next/link";
import { Match } from "@/types";

export default function MatchesPage() {
  const { matches, currentUser, setCurrentUser, messages } = useStore();
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [messageInput, setMessageInput] = useState("");

  useEffect(() => {
    if (!currentUser) {
      setCurrentUser(currentMockUser);
    }
  }, []);

  const getMatchedUser = (match: Match) => {
    const otherUserId = match.users.find((id) => id !== currentUser?.id);
    return mockUsers.find((u) => u.id === otherUserId);
  };

  const handleSendMessage = () => {
    if (!messageInput.trim() || !selectedMatch) return;
    // In a real app, this would send the message
    setMessageInput("");
  };

  if (matches.length === 0) {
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
                href="/activity"
                className="px-6 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition"
              >
                🏃‍♀️ Activity
              </Link>
              <Link
                href="/profile"
                className="px-6 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition"
              >
                👤 Profile
              </Link>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16 flex items-center justify-center">
          <div className="text-center">
            <div className="text-8xl mb-6">💬</div>
            <h2 className="text-4xl font-bold text-white mb-4">
              No matches yet!
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Start swiping to find running partners
            </p>
            <Link
              href="/swipe"
              className="px-8 py-4 bg-white text-primary font-bold rounded-full text-xl hover:scale-105 transition-transform shadow-lg inline-block"
            >
              Start Swiping
            </Link>
          </div>
        </div>
      </main>
    );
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
              href="/activity"
              className="px-6 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition"
            >
              🏃‍♀️ Activity
            </Link>
            <Link
              href="/profile"
              className="px-6 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition"
            >
              👤 Profile
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl font-bold text-white mb-8">Your Matches</h1>

          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {matches.map((match) => {
              const matchedUser = getMatchedUser(match);
              if (!matchedUser) return null;

              return (
                <div
                  key={match.id}
                  className="bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition-transform cursor-pointer"
                  onClick={() => setSelectedMatch(match)}
                >
                  <div className="relative h-48">
                    <img
                      src={matchedUser.photos[0]}
                      alt={matchedUser.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-gray-800">
                      {matchedUser.name}, {matchedUser.age}
                    </h3>
                    <p className="text-sm text-gray-600 mb-2">
                      📍 {matchedUser.location.city}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className="text-xs px-3 py-1 bg-primary-light/20 text-primary-dark rounded-full font-semibold">
                        {matchedUser.runningStats.avgPace}
                      </span>
                      <span className="text-xs px-3 py-1 bg-secondary-light/20 text-secondary-dark rounded-full font-semibold">
                        {matchedUser.runningStats.preferredDistance}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Chat Modal */}
      {selectedMatch && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedMatch(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full max-h-[80vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Chat Header */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden">
                  <img
                    src={getMatchedUser(selectedMatch)?.photos[0]}
                    alt={getMatchedUser(selectedMatch)?.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    {getMatchedUser(selectedMatch)?.name}
                  </h3>
                  <p className="text-gray-600">
                    Matched{" "}
                    {new Date(selectedMatch.matchedAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="text-center mb-6">
                <div className="text-6xl mb-4">🎉</div>
                <p className="text-gray-600">
                  You matched with {getMatchedUser(selectedMatch)?.name}!
                </p>
                <p className="text-gray-500 text-sm mt-2">
                  Start the conversation and plan a run together!
                </p>
              </div>

              {/* Example starter messages */}
              <div className="space-y-3">
                <button className="w-full p-4 bg-gray-50 rounded-xl text-left hover:bg-gray-100 transition">
                  <p className="text-gray-700">
                    Hey! Want to do a morning run this weekend? 🏃‍♂️
                  </p>
                </button>
                <button className="w-full p-4 bg-gray-50 rounded-xl text-left hover:bg-gray-100 transition">
                  <p className="text-gray-700">
                    Your pace is awesome! Where do you usually run? 🌟
                  </p>
                </button>
                <button className="w-full p-4 bg-gray-50 rounded-xl text-left hover:bg-gray-100 transition">
                  <p className="text-gray-700">
                    Nice to match! Training for anything special? 🏅
                  </p>
                </button>
              </div>
            </div>

            {/* Message Input */}
            <div className="p-6 border-t border-gray-200">
              <div className="flex gap-3">
                <input
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:border-primary"
                  onKeyPress={(e) => {
                    if (e.key === "Enter") handleSendMessage();
                  }}
                />
                <button
                  onClick={handleSendMessage}
                  className="px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary-dark transition disabled:opacity-50"
                  disabled={!messageInput.trim()}
                >
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
