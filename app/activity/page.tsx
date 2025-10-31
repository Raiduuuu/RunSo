"use client";

import { useEffect } from "react";
import { useStore } from "@/store/useStore";
import { mockActivities, currentMockUser } from "@/lib/mockData";
import Link from "next/link";

export default function ActivityPage() {
  const { activities, setActivities, likeActivity, currentUser, setCurrentUser } =
    useStore();

  useEffect(() => {
    if (!currentUser) {
      setCurrentUser(currentMockUser);
    }
    if (activities.length === 0) {
      setActivities(mockActivities);
    }
  }, []);

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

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
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-4xl font-bold text-white">Activity Feed</h1>
            <Link
              href="/track"
              className="px-6 py-3 bg-white text-primary font-bold rounded-full hover:scale-105 transition-transform shadow-lg"
            >
              + Track Run
            </Link>
          </div>

          {/* Activities */}
          <div className="space-y-6">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="bg-white/95 backdrop-blur-sm rounded-2xl shadow-xl overflow-hidden"
              >
                {/* Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white font-bold text-lg">
                      {activity.userId === "1"
                        ? "S"
                        : activity.userId === "2"
                          ? "A"
                          : "E"}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-800">
                        {activity.userId === "1"
                          ? "Sarah"
                          : activity.userId === "2"
                            ? "Alex"
                            : "Emma"}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {formatDate(activity.date)}
                      </p>
                    </div>
                  </div>
                  {activity.title && (
                    <h4 className="text-xl font-bold text-gray-800 mb-1">
                      {activity.title}
                    </h4>
                  )}
                  {activity.description && (
                    <p className="text-gray-700">{activity.description}</p>
                  )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-4 gap-4 p-6 bg-gray-50">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">
                      {activity.distance.toFixed(1)}
                    </div>
                    <div className="text-sm text-gray-600">km</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-secondary">
                      {activity.pace}
                    </div>
                    <div className="text-sm text-gray-600">pace</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-accent-dark">
                      {formatDuration(activity.duration)}
                    </div>
                    <div className="text-sm text-gray-600">time</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">
                      {activity.type === "run" ? "🏃" : "🚶"}
                    </div>
                    <div className="text-sm text-gray-600 capitalize">
                      {activity.type}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="p-6 border-t border-gray-100 flex items-center gap-6">
                  <button
                    onClick={() =>
                      likeActivity(activity.id, currentUser?.id || "current")
                    }
                    className={`flex items-center gap-2 ${
                      activity.likes.includes(currentUser?.id || "current")
                        ? "text-red-500"
                        : "text-gray-500 hover:text-red-500"
                    } transition font-semibold`}
                  >
                    {activity.likes.includes(currentUser?.id || "current")
                      ? "❤️"
                      : "🤍"}{" "}
                    {activity.likes.length}
                  </button>
                  <button className="flex items-center gap-2 text-gray-500 hover:text-primary transition font-semibold">
                    💬 {activity.comments.length}
                  </button>
                </div>

                {/* Comments */}
                {activity.comments.length > 0 && (
                  <div className="px-6 pb-6 space-y-3">
                    {activity.comments.map((comment) => (
                      <div key={comment.id} className="flex gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                          {comment.userName[0]}
                        </div>
                        <div>
                          <span className="font-semibold text-gray-800">
                            {comment.userName}
                          </span>{" "}
                          <span className="text-gray-700">
                            {comment.content}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
