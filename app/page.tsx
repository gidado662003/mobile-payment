"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

interface LoginOption {
  name: string;
  icon: string;
}

const LOGIN_OPTIONS: LoginOption[] = [
  { name: "Google", icon: "/google-icon.svg" },
  { name: "Facebook", icon: "/facebook-icon.svg" },
  { name: "Apple", icon: "/apple-icon.svg" },
];

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    console.log("Form submitted");
  };

  const handleSocialLogin = async (provider: string) => {
    console.log(`Logging in with ${provider}`);
  };

  return (
    <div className=" flex items-center justify-center bg-background">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <header className="space-y-2 ">
          <h1 className="text-3xl font-bold tracking-tight">Welcome Back!</h1>
          <p className="text-muted-foreground">
            Smart. Secure. Subscription made easy.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-3">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={isLoading}
              className="w-full"
              aria-label="Email address"
            />
            <Input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={isLoading}
              className="w-full"
              aria-label="Password"
            />
          </div>

          <Button
            type="submit"
            className="w-full"
            variant="cyan"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Get Started"}
          </Button>
        </form>
        {/* <Button
          type="button"
          variant="link"
          onClick={() => console.log("Navigate to forgot password")}
        >
          Forgot Password?
        </Button> */}

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or</span>
          </div>
        </div>

        <div className="flex flex-col gap-3 mb-28">
          {LOGIN_OPTIONS.map((option) => (
            <Button
              key={option.name}
              type="button"
              variant="outline"
              className="w-full gap-2"
              onClick={() => handleSocialLogin(option.name)}
              disabled={isLoading}
            >
              <Image
                src={option.icon}
                alt={`${option.name} icon`}
                width={20}
                height={20}
                className="flex-shrink-0"
              />
              <span>Continue with {option.name}</span>
            </Button>
          ))}
        </div>

        <p className="text-sm text-center text-muted-foreground">
          Don't have an account?
          <Button
            variant="link"
            onClick={() => console.log("Navigate to sign up")}
          >
            Sign Up Now
          </Button>
        </p>
      </div>
    </div>
  );
}
