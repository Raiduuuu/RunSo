"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    city: "",
    bio: "",
    avgPace: "",
    weeklyDistance: "",
    preferredDistance: "10K",
    runningLevel: "Intermediate",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // In a real app, save the user data
      router.push("/swipe");
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary-light via-secondary to-accent flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="text-5xl font-bold text-white inline-block">
            RunSo
          </Link>
          <p className="text-white/90 text-xl mt-2">
            Create your running profile
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-white text-sm font-semibold">
              Step {step} of 3
            </span>
            <span className="text-white text-sm font-semibold">
              {Math.round((step / 3) * 100)}%
            </span>
          </div>
          <div className="h-2 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white transition-all duration-300"
              style={{ width: `${(step / 3) * 100}%` }}
            />
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
          {/* Step 1: Basic Info */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Basic Info
              </h2>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Age
                </label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Your age"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  City
                </label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Your city"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Bio
                </label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  placeholder="Tell us about yourself and your running style..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary resize-none"
                />
              </div>
            </div>
          )}

          {/* Step 2: Running Stats */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Running Stats
              </h2>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Average Pace (e.g., 5:30/km)
                </label>
                <input
                  type="text"
                  name="avgPace"
                  value={formData.avgPace}
                  onChange={handleChange}
                  placeholder="5:30/km"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Weekly Distance (km)
                </label>
                <input
                  type="number"
                  name="weeklyDistance"
                  value={formData.weeklyDistance}
                  onChange={handleChange}
                  placeholder="40"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Preferred Distance
                </label>
                <select
                  name="preferredDistance"
                  value={formData.preferredDistance}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary"
                >
                  <option value="5K">5K</option>
                  <option value="10K">10K</option>
                  <option value="Half Marathon">Half Marathon</option>
                  <option value="Marathon">Marathon</option>
                  <option value="Ultra">Ultra</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">
                  Running Level
                </label>
                <select
                  name="runningLevel"
                  value={formData.runningLevel}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:border-primary"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                  <option value="Elite">Elite</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 3: Photos */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">
                Add Photos
              </h2>

              <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-2xl">
                <div className="text-6xl mb-4">📸</div>
                <p className="text-gray-600 text-lg mb-4">
                  Upload your best running photos
                </p>
                <button className="px-6 py-3 bg-primary text-white font-semibold rounded-full hover:bg-primary-dark transition">
                  Choose Photos
                </button>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                <p className="text-yellow-800 text-sm">
                  💡 <strong>Tip:</strong> Add photos of you running, at races,
                  or in running gear to get more matches!
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <button
                onClick={handleBack}
                className="flex-1 py-4 border-2 border-primary text-primary font-bold rounded-full text-lg hover:bg-primary-light/10 transition"
              >
                Back
              </button>
            )}
            <button
              onClick={handleNext}
              className="flex-1 py-4 bg-primary text-white font-bold rounded-full text-lg hover:bg-primary-dark transition"
            >
              {step === 3 ? "Start Swiping!" : "Next"}
            </button>
          </div>
        </div>

        {/* Skip Link */}
        <div className="text-center mt-6">
          <Link
            href="/swipe"
            className="text-white hover:text-white/80 transition"
          >
            Skip for now →
          </Link>
        </div>
      </div>
    </main>
  );
}
