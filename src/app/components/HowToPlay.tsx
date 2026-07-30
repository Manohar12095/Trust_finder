"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: 1,
    title: "Create Your Quiz",
    description: "Answer 10 questions about yourself, then your friends will guess your choices.",
    emoji: "✏️",
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    number: 2,
    title: "Share With Friends",
    description: "Send your unique quiz link to your friends and wait for them to answer.",
    emoji: "🔗",
    color: "bg-pink-100 text-pink-600",
  },
  {
    number: 3,
    title: "Find Fake Friends",
    description: "Check the leaderboard and see who really knows you (and who doesn't!).",
    emoji: "👀",
    color: "bg-orange-100 text-orange-600",
  },
];

export default function HowToPlay() {
  return (
    <section className="w-full max-w-5xl mx-auto px-4 py-8 md:py-12">
      <div className="text-center mb-10 md:mb-14">
        <h2 className="text-3xl md:text-4xl font-bold mb-3 font-heading text-gray-900">
          How to Play
        </h2>
        <p className="text-lg text-gray-500">
          Let&apos;s see if your friends actually know your choices
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
        {steps.map((step, index) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.15 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center p-6 md:p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Step icon circle */}
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-2xl text-2xl mb-6 shadow-sm ${step.color}`}
            >
              {step.emoji}
            </div>

            {/* Step content */}
            <div>
              <h3 className="text-xl font-bold mb-3 font-heading text-gray-900">
                {step.number}. {step.title}
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
