"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";

const SignInPage = () => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // useSearchParams hook to read current url of the page

  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/";


  const handleSignIn = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const { email, password } = Object.fromEntries(new FormData(e.currentTarget));
    setLoading(true);
    const { error } = await authClient.signIn.email({ email, password });
    setLoading(false);

    if (error) {
      setError(error.message || "Sign in failed. Please try again.");
      return;
    }

    setSuccess("Signed in successfully!");
    toast.success("Signed in successfully!");
    setTimeout(() => router.push(redirectTo), 1500);
  };

  const handleGoogle = async () => {
    setError("");
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: "/" });
    if (error) setError(error.message || "Google sign in failed.");
  };

  return (
    <div className="flex justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-2xl bg-[#3e3d3d] p-8 text-white">
        <h1 className="text-center text-2xl font-bold">Welcome back</h1>

        <form onSubmit={handleSignIn} className="mt-6 flex flex-col gap-4">
          <Input name="email" type="email" aria-label="Email" placeholder="Email" required />
          <div className="relative">
            <Input
              name="password"
              type={showPassword ? "text" : "password"}
              aria-label="Password"
              placeholder="Password"
              className="w-full pr-10"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
          {success && <p className="text-sm text-green-400">{success}</p>}

          <Button type="submit" isDisabled={loading} className="w-full bg-[#5C53FE]">
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <Button variant="outline" onPress={handleGoogle} className="mt-3 w-full text-white">
          <FcGoogle /> Sign in with Google
        </Button>


        {/* navigation with redirectTo job id of the apply job page  */}
        <p className="mt-6 text-center text-sm text-gray-400">
          New here?{" "}
          <Link href={`/signup?redirect=${redirectTo}`} className="text-[#5C53FE]">Create an account</Link>
        </p>
        <p className="mt-2 text-center text-sm">
          <Link href="/" className="text-gray-400">← Back to home</Link>
        </p>
      </div>
    </div>
  );
};

export default SignInPage;