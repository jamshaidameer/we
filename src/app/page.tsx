"use client"

import Image from "next/image"
import Link from "next/link"

export default function Home() {
  return (
    <main
      className="relative min-h-screen flex flex-col items-center justify-center text-white bg-cover bg-center"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >
      {/* Black overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        {/* Profile Section */}
        <Image
          src="/My Pic.jpg"
          alt="My Pic"
          width={160}
          height={160}
          className="rounded-full shadow-2xl border-4 border-white"
        />
        <h1 className="text-4xl font-extrabold mt-6 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Jamshaid Ameer
        </h1>
        <p className="text-gray-300 mt-2 text-lg">Frontend Developer</p>

        {/* Navigation Boxes */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-12 w-full max-w-3xl px-6">
          <Link href="/about">
            <div className="bg-blue-600/90 hover:scale-105 transition-transform duration-300 text-white px-6 py-8 rounded-2xl shadow-lg cursor-pointer font-semibold">
              About
            </div>
          </Link>
          <Link href="/contact">
            <div className="bg-green-600/90 hover:scale-105 transition-transform duration-300 text-white px-6 py-8 rounded-2xl shadow-lg cursor-pointer font-semibold">
              Contact
            </div>
          </Link>
          <Link href="/services">
            <div className="bg-purple-600/90 hover:scale-105 transition-transform duration-300 text-white px-6 py-8 rounded-2xl shadow-lg cursor-pointer font-semibold">
              Services
            </div>
          </Link>
        </div>
      </div>
    </main>
  )
}
