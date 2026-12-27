"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button, Input } from "@heroui/react";
import { Label, Radio, RadioGroup} from "@heroui/react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { toast } from "react-toastify";
import { authClient } from "@/lib/auth-client";

export default function SignUpPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [userRole, setUserRole] = useState("seeker"); // Default role

  // useSearchParams hook to read current url of the page
    const searchParams = useSearchParams();
    const redirectTo = searchParams.get("redirect") || "/";

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    const { name, email, password } = Object.fromEntries(new FormData(e.currentTarget));
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }


    // set user role's plan

    const plan = userRole === 'seeker' ? 'seeker_free' : 'recruiter_free';

    setLoading(true);
    const { error } = await authClient.signUp.email({ name, email, password, userRole, plan });
    setLoading(false);

    if (error) {
      setError(error.message || "Sign up failed. Please try again.");
      return;
    }

    setSuccess("Account created successfully!");
    toast.success("Account created successfully!");
    setTimeout(() => router.push(redirectTo), 1500);
  };

  const handleGoogle = async () => {
    setError("");
    const { error } = await authClient.signIn.social({ provider: "google", callbackURL: "/" });
    if (error) setError(error.message || "Google sign up failed.");
  };

  return (
    <div className="flex justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-2xl bg-[#323131] p-8 text-white">
        <h1 className="text-center text-2xl font-bold">Create your account</h1>

        <form onSubmit={handleSignUp} className="mt-6 flex flex-col gap-4">

          {/* Name input */}
          <Input name="name" aria-label="Name" placeholder="Your name" required />

          {/* Email input */}
          <Input name="email" type="email" aria-label="Email" placeholder="Email" required />

          {/* Password input with show/hide toggle */}
          <div className="relative">
            <Input
              name="password"
              type={showPassword ? "text" : "password"}
              aria-label="Password"
              placeholder="Password (min 8 characters)"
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

          {/* User role selection */}

           <div className="flex flex-col gap-4">
            <Label>User Role</Label>
            <RadioGroup defaultValue="seeker" name="userRole" onChange = {value => setUserRole(value)} orientation="horizontal">
              <Radio value="seeker">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  Seeker
                </Radio.Content>
              </Radio>
              <Radio value="recruiter">
                <Radio.Content>
                  <Radio.Control>
                    <Radio.Indicator />
                  </Radio.Control>
                  Recruiter
                </Radio.Content>
              </Radio>
            </RadioGroup>
          </div>

          <Button type="submit" isDisabled={loading} className="w-full bg-[#5C53FE]">
            {loading ? "Creating account..." : "Sign Up"}
          </Button>
        </form>

        {/* Google sign up button */}

        <Button variant="outline" onPress={handleGoogle} className="mt-3 w-full text-white">
          <FcGoogle /> Sign up with Google
        </Button>


        {/* Navigation */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link href={`/signin?redirect=${redirectTo}`} className="text-[#5C53FE]">Sign in</Link>
        </p>
        <p className="mt-2 text-center text-sm">
          <Link href="/" className="text-gray-400">← Back to home</Link>
        </p>
      </div>
    </div>
  );
}