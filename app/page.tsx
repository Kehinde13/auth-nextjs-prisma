import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans flex flex-col items-center justify-center min-h-screen p-8 bg-gray-50 dark:bg-gray-900">
      {/* Logo */}
      <div className="flex flex-col items-center gap-4">
        <Image
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
          className="dark:invert"
        />
        <p className="text-gray-700 dark:text-gray-300 text-lg text-center">
          Welcome to our Next.js + Prisma + JWT Authentication App
        </p>
      </div>

      {/* Auth Buttons */}
      <div className="flex gap-6 mt-8">
        <Link
          href="/login"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow hover:bg-blue-700 transition-colors"
        >
          Login
        </Link>
        <Link
          href="/signup"
          className="bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700 transition-colors"
        >
          Sign Up
        </Link>
      </div>

      {/* Footer */}
      <footer className="mt-12 text-gray-500 text-sm">
        Built with ❤️ using Next.js, Prisma, and PostgreSQL
      </footer>
    </div>
  );
}
