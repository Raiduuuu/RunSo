"use client";

import { UserProfile } from "@/types";
import { useState, useRef, useEffect } from "react";
import Image from "next/image";

interface SwipeCardProps {
  user: UserProfile;
  onSwipe: (direction: "left" | "right") => void;
  isTopCard: boolean;
}

export default function SwipeCard({ user, onSwipe, isTopCard }: SwipeCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [startPos, setStartPos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleDragStart = (clientX: number, clientY: number) => {
    if (!isTopCard) return;
    setIsDragging(true);
    setStartPos({ x: clientX, y: clientY });
  };

  const handleDragMove = (clientX: number, clientY: number) => {
    if (!isDragging || !isTopCard) return;
    const deltaX = clientX - startPos.x;
    const deltaY = clientY - startPos.y;
    setDragOffset({ x: deltaX, y: deltaY });
  };

  const handleDragEnd = () => {
    if (!isDragging || !isTopCard) return;
    setIsDragging(false);

    const threshold = 100;
    if (Math.abs(dragOffset.x) > threshold) {
      if (dragOffset.x > 0) {
        onSwipe("right");
      } else {
        onSwipe("left");
      }
    }
    setDragOffset({ x: 0, y: 0 });
  };

  // Mouse events
  const handleMouseDown = (e: React.MouseEvent) => {
    handleDragStart(e.clientX, e.clientY);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    handleDragMove(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    handleDragEnd();
  };

  // Touch events
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    handleDragStart(touch.clientX, touch.clientY);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    handleDragMove(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = () => {
    handleDragEnd();
  };

  const rotation = dragOffset.x * 0.1;
  const opacity = Math.max(0.5, 1 - Math.abs(dragOffset.x) / 200);

  return (
    <div
      ref={cardRef}
      className={`absolute w-full h-full ${isTopCard ? "cursor-grab active:cursor-grabbing" : ""}`}
      style={{
        transform: `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${rotation}deg)`,
        opacity,
        zIndex: isTopCard ? 10 : 1,
        transition: isDragging ? "none" : "all 0.3s ease-out",
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative w-full h-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Photo */}
        <div className="relative w-full h-2/3 bg-gray-200">
          <img
            src={user.photos[0]}
            alt={user.name}
            className="w-full h-full object-cover"
          />

          {/* Swipe indicators */}
          {dragOffset.x > 50 && (
            <div className="absolute top-8 right-8 bg-green-500 text-white px-6 py-3 rounded-lg font-bold text-2xl rotate-12 border-4 border-white">
              LIKE
            </div>
          )}
          {dragOffset.x < -50 && (
            <div className="absolute top-8 left-8 bg-red-500 text-white px-6 py-3 rounded-lg font-bold text-2xl -rotate-12 border-4 border-white">
              PASS
            </div>
          )}
        </div>

        {/* Info */}
        <div className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">
                {user.name}, {user.age}
              </h2>
              <p className="text-gray-600 flex items-center gap-2">
                📍 {user.location.city}
              </p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">
                {user.runningStats.avgPace}
              </div>
              <div className="text-sm text-gray-600">avg pace</div>
            </div>
          </div>

          <p className="text-gray-700 text-lg">{user.bio}</p>

          <div className="flex gap-3 flex-wrap">
            <span className="px-4 py-2 bg-primary-light/20 text-primary-dark rounded-full text-sm font-semibold">
              {user.runningStats.runningLevel}
            </span>
            <span className="px-4 py-2 bg-secondary-light/20 text-secondary-dark rounded-full text-sm font-semibold">
              {user.runningStats.preferredDistance}
            </span>
            <span className="px-4 py-2 bg-accent/20 text-accent-dark rounded-full text-sm font-semibold">
              {user.runningStats.weeklyDistance}km/week
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
