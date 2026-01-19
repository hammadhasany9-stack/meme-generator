"use client";
import React from "react";
import Link from "next/link";
import { db } from "@/lib/instant";
import { LogOut, User, Zap } from "lucide-react";

export const Navbar = () => {
  const { user, isLoading } = db.useAuth();

  const handleLogout = () => {
    db.auth.signOut();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 z-[100] px-6 flex items-center justify-between">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
          <Zap className="w-5 h-5 text-white fill-current" />
        </div>
        <span className="text-white font-black uppercase tracking-tighter text-xl">
          Meme<span className="text-purple-500">Gen</span>
        </span>
      </div>

      {/* Auth Section */}
      <div className="flex items-center gap-4">
        {isLoading ? (
          <div className="w-24 h-8 bg-zinc-800 animate-pulse rounded-full" />
        ) : user ? (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full">
              <User className="w-4 h-4 text-zinc-400" />
              <span className="text-xs text-zinc-300 font-medium max-w-[120px] truncate">
                {user.email}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <Link
            href="/login"
            className="px-6 py-2 bg-white text-black text-xs font-black uppercase tracking-widest rounded-full hover:bg-purple-500 hover:text-white transition-all active:scale-95"
          >
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};