"use client";
import { useState, useEffect } from "react";
import { db } from "@/lib/instant";
import { useRouter } from "next/navigation"; // Import the router

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [sent, setSent] = useState(false);
  const { user, isLoading } = db.useAuth();
  const router = useRouter();

  // Redirect if the user is already logged in
  useEffect(() => {
    if (user) {
      router.push("/"); // Send them to the editor
    }
  }, [user, router]);

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await db.auth.sendMagicCode({ email });
      setSent(true);
    } catch (err) {
      alert("Error sending code");
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await db.auth.signInWithMagicCode({ email, code });
      // The useEffect above will handle the redirect once 'user' is populated
    } catch (err) {
      alert("Invalid code. Please check your email and try again.");
    }
  };

  if (isLoading) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Loading Auth...</div>;

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      {/* ... Your existing UI code from the previous step ... */}
      <div className="w-full max-w-md bg-zinc-900 p-8 rounded-3xl border border-zinc-800 shadow-2xl text-white">
          <h1 className="text-2xl font-black uppercase mb-6">{sent ? "Enter Code" : "Login"}</h1>
          {!sent ? (
              <form onSubmit={handleSendCode} className="flex flex-col gap-4">
                  <input 
                    className="bg-zinc-950 p-4 rounded-xl border border-zinc-800" 
                    placeholder="Email" 
                    value={email} 
                    onChange={e => setEmail(e.target.value)} 
                  />
                  <button className="bg-purple-600 p-4 rounded-xl font-bold">Send Code</button>
              </form>
          ) : (
              <form onSubmit={handleVerifyCode} className="flex flex-col gap-4">
                  <input 
                    className="bg-zinc-950 p-4 rounded-xl border border-zinc-800" 
                    placeholder="6-digit code" 
                    value={code} 
                    onChange={e => setCode(e.target.value)} 
                  />
                  <button className="bg-white text-black p-4 rounded-xl font-bold">Verify</button>
              </form>
          )}
      </div>
    </div>
  );
}