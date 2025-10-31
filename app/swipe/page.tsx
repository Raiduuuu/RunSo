"use client";

import { useEffect, useState } from "react";
import { useStore } from "@/store/useStore";
import { mockUsers, currentMockUser } from "@/lib/mockData";
import SwipeCard from "@/components/SwipeCard";
import Link from "next/link";
import { Match } from "@/types";

export default function SwipePage() {
  const {
    currentUser,
    setCurrentUser,
    swipeUsers,
    setSwipeUsers,
    removeSwipeUser,
    addSwipeAction,
    addMatch,
    addNotification,
  } = useStore();

  const [showMatchModal, setShowMatchModal] = useState(false);
  const [matchedUser, setMatchedUser] = useState<string | null>(null);

  useEffect(() => {
    // Initialize current user and swipe users
    if (!currentUser) {
      setCurrentUser(currentMockUser);
    }
    if (swipeUsers.length === 0) {
      setSwipeUsers(mockUsers);
    }
  }, []);

  const handleSwipe = (direction: "left" | "right") => {
    if (swipeUsers.length === 0) return;

    const currentSwipeUser = swipeUsers[0];

    // Record the swipe action
    addSwipeAction({
      userId: currentUser?.id || "current",
      targetUserId: currentSwipeUser.id,
      action: direction === "right" ? "like" : "pass",
      timestamp: new Date(),
    });

    // If swiped right, simulate a match (30% chance)
    if (direction === "right" && Math.random() > 0.7) {
      const newMatch: Match = {
        id: `match-${Date.now()}`,
        users: [currentUser?.id || "current", currentSwipeUser.id],
        matchedAt: new Date(),
        status: "active",
      };

      addMatch(newMatch);
      addNotification({
        id: `notif-${Date.now()}`,
        userId: currentUser?.id || "current",
        type: "new_match",
        title: "New Match! 🎉",
        message: `You matched with ${currentSwipeUser.name}!`,
        read: false,
        createdAt: new Date(),
      });

      setMatchedUser(currentSwipeUser.name);
      setShowMatchModal(true);

      setTimeout(() => {
        setShowMatchModal(false);
        setMatchedUser(null);
      }, 3000);
    }

    // Remove the swiped user
    removeSwipeUser(currentSwipeUser.id);
  };

  const handleLikeClick = () => {
    handleSwipe("right");
  };

  const handlePassClick = () => {
    handleSwipe("left");
  };

  if (swipeUsers.length === 0) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-primary-light via-secondary to-accent flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl mb-6">😅</div>
          <h2 className="text-4xl font-bold text-white mb-4">
            No more runners nearby!
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Check back later for more matches
          </p>
          <Link
            href="/"
            className="px-8 py-4 bg-white text-primary font-bold rounded-full text-xl hover:scale-105 transition-transform shadow-lg inline-block"
          >
            Back to Home
          </Link>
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
            <Link
              href="/profile"
              className="px-6 py-2 bg-white/20 backdrop-blur-sm text-white rounded-full font-semibold hover:bg-white/30 transition"
            >
              👤 Profile
            </Link>
          </div>
        </div>
      </div>

      {/* Swipe Area */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-md mx-auto">
          {/* Card Stack */}
          <div className="relative h-[600px] mb-8">
            {swipeUsers.slice(0, 3).map((user, index) => (
              <SwipeCard
                key={user.id}
                user={user}
                onSwipe={handleSwipe}
                isTopCard={index === 0}
              />
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-8">
            <button
              onClick={handlePassClick}
              className="w-20 h-20 bg-white rounded-full shadow-xl flex items-center justify-center text-4xl hover:scale-110 transition-transform active:scale-95"
              aria-label="Pass"
            >
              ❌
            </button>
            <button
              onClick={handleLikeClick}
              className="w-20 h-20 bg-white rounded-full shadow-xl flex items-center justify-center text-4xl hover:scale-110 transition-transform active:scale-95"
              aria-label="Like"
            >
              💚
            </button>
          </div>

          {/* Counter */}
          <div className="text-center mt-8">
            <p className="text-white text-lg">
              {swipeUsers.length} runner{swipeUsers.length !== 1 ? "s" : ""}{" "}
              nearby
            </p>
          </div>
        </div>
      </div>

      {/* Match Modal */}
      {showMatchModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl p-12 text-center animate-bounce">
            <div className="text-8xl mb-4">🎉</div>
            <h2 className="text-4xl font-bold text-primary mb-4">
              It's a Match!
            </h2>
            <p className="text-2xl text-gray-700">
              You and {matchedUser} liked each other!
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
