"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Header from "./components/Header";
import HowToPlay from "./components/HowToPlay";
import Leaderboard from "./components/Leaderboard";
import { getUserLeaderboard, type User, type Attempt, type Quiz } from "./lib/db";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [showLeaderboard, setShowLeaderboard] = useState(false);
  const [leaderboardData, setLeaderboardData] = useState<{
    quiz: Quiz | null;
    attempts: Attempt[];
  }>({ quiz: null, attempts: [] });
  const [leaderboardLoading, setLeaderboardLoading] = useState(false);

  // Check if user is logged in
  useEffect(() => {
    const stored = localStorage.getItem("trustmenot_user");
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem("trustmenot_user");
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("trustmenot_user");
    setUser(null);
    setShowLeaderboard(false);
  };

  const handleViewLeaderboard = async () => {
    if (!user) return;
    setLeaderboardLoading(true);
    try {
      const result = await getUserLeaderboard(user.id);
      setLeaderboardData(result);
      setShowLeaderboard(true);
    } catch {
      setLeaderboardData({ quiz: null, attempts: [] });
      setShowLeaderboard(true);
    }
    setLeaderboardLoading(false);
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      {/* Main Content Container */}
      <main className="flex flex-1 flex-col items-center w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        {/* User greeting bar */}
        {user && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl mt-6"
          >
            <div className="flex items-center justify-between rounded-2xl px-5 py-4 border-2 bg-indigo-50 border-indigo-100">
              <div className="flex items-center gap-3">
                <span className="text-2xl">👋</span>
                <p className="font-bold text-base md:text-lg text-indigo-900 font-heading">
                  Hi, {user.name}!
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="text-sm font-bold px-4 py-2 rounded-xl bg-red-100 text-red-600 hover:bg-red-200 transition-colors"
              >
                Logout
              </button>
            </div>
          </motion.div>
        )}

        {/* Hero Section Container (Responsive Grid/Flex) */}
        <div className="w-full flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 pt-10 pb-8 md:pt-16 md:pb-12">

          {/* Left Column: Text & CTA */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight font-heading text-gray-900 mb-6">
              find friends<br />
              you shouldn&apos;t<br />
              <span className="text-primary">&quot;trust&quot;</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-md">
              Create your quiz, share it with your friends, and see who <span className="font-semibold text-pink-500">really</span> knows you.
            </p>

            {/* CTAs */}
            <div className="w-full max-w-sm md:max-w-md flex flex-col gap-4">
              {!user ? (
                <div className="card text-center animate-fade-in w-full shadow-sm">
                  <div className="text-4xl mb-3">🔐</div>
                  <h2 className="text-xl font-bold mb-2 font-heading">
                    Login to get started
                  </h2>
                  <p className="text-sm mb-6 text-gray-500">
                    Create an account to make quizzes and track your friends&apos; scores!
                  </p>
                  <Link href="/login" className="block w-full">
                    <button className="btn-primary w-full shadow-sm hover:shadow-md">
                      Login / Sign Up 🚀
                    </button>
                  </Link>
                </div>
              ) : (
                <Link href="/create" className="block w-full animate-fade-in">
                  <button className="btn-primary w-full shadow-sm hover:shadow-md py-4 text-xl" id="create-quiz-btn">
                    ✨ Create Quiz ❤️
                  </button>
                </Link>
              )}

              {user && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="w-full"
                >
                  <button
                    onClick={handleViewLeaderboard}
                    disabled={leaderboardLoading}
                    className="leaderboard-btn w-full py-4 text-xl"
                    id="leaderboard-btn"
                  >
                    <span className="text-2xl">🏆</span>
                    <span className="font-bold">
                      {leaderboardLoading ? "Loading..." : "View Leaderboard"}
                    </span>
                  </button>
                </motion.div>
              )}
            </div>
          </div>

          {/* Right Column: Hero Image & Mascot */}
          <div className="flex flex-col items-center justify-center flex-1 w-full max-w-sm md:max-w-md relative mt-8 md:mt-0">
            <div className="relative animate-float w-full aspect-square max-w-[340px]">
              <Image
                src="/images/hero.png"
                alt="Friends whispering"
                fill
                className="object-contain drop-shadow-xl"
                priority
              />
            </div>

            {/* Mascot - positioned decoratively on desktop */}
            <div className="hidden md:block absolute -bottom-10 -right-10 animate-bounce-gentle">
              <Image
                src="/images/mascot.png"
                alt="Mascot"
                width={120}
                height={120}
                className="drop-shadow-lg"
              />
            </div>
            <div className="md:hidden mt-8 animate-bounce-gentle">
              <Image
                src="/images/mascot.png"
                alt="Mascot"
                width={100}
                height={100}
                className="drop-shadow-md"
              />
            </div>
          </div>
        </div>

        {/* Language selector (decorative) */}
        <div className="my-6">
          <div className="inline-flex items-center gap-2 rounded-full px-6 py-2 border border-gray-200 bg-white text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 transition-colors cursor-pointer">
            English (English)
            <span className="flex h-5 w-5 items-center justify-center rounded-full text-xs bg-gray-100 text-gray-500">
              ▾
            </span>
          </div>
        </div>

        {/* Leaderboard display */}
        {showLeaderboard && user && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl px-4 mt-8 mb-12"
          >
            {leaderboardData.quiz ? (
              <Leaderboard
                attempts={leaderboardData.attempts}
                totalQuestions={leaderboardData.quiz.question_ids.length}
                creatorName={user.name || ""}
              />
            ) : (
              <div className="card text-center py-8">
                <div className="text-5xl mb-4">📝</div>
                <p className="font-bold text-xl font-heading text-gray-900">
                  No quiz created yet!
                </p>
                <p className="text-base mt-2 text-gray-500">
                  Create a quiz first, share the link, and check back to see scores.
                </p>
              </div>
            )}

            {/* Close leaderboard */}
            <button
              onClick={() => setShowLeaderboard(false)}
              className="w-full mt-4 py-3 text-sm font-bold text-center rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
            >
              Close Leaderboard ✕
            </button>
          </motion.section>
        )}

        {/* How to Play Section */}
        <div className="w-full mt-8 md:mt-16 border-t border-gray-100 pt-8 md:pt-16">
          <HowToPlay />
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-10 px-4 text-center border-t border-gray-200 bg-white mt-auto">

        <p className="text-sm text-gray-400 mt-6">
          contact me at " manohar-portfolio-gray.vercel.app ". <br />
          Created By Manohar. S
        </p>
      </footer>
    </div>
  );
}
