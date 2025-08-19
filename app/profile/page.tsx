"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface User {
  name: string;
  email: string;
}

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/user/profile", {
          method: "GET",
          credentials: "include", // ✅ send cookies with request
        });

        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
        } else {
          router.push("/login"); // ❌ unauthorized → redirect
        }
      } catch (err) {
        console.error("Profile fetch failed", err);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", {
      method: "POST",
      credentials: "include", // ✅ clears cookie on server
    });
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 px-4">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg text-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
          Profile
        </h1>

        {user ? (
          <>
            <p className="text-gray-700 dark:text-gray-300 mb-2">
              <span className="font-semibold">Name:</span> {user.name}
            </p>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              <span className="font-semibold">Email:</span> {user.email}
            </p>

            <button
              onClick={handleLogout}
              className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Logout
            </button>
          </>
        ) : (
          <p className="text-gray-500 dark:text-gray-400">
            No user data found
          </p>
        )}
      </div>
    </div>
  );
}
