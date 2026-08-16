"use client";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useRouter } from "next/navigation";
import LoginOption from "@/components/auth/loginOption";

interface InputField {
  id: string;
  name: string;
  type: string;
  placeholder: string;
  autoComplete: string;
  ariaLabel: string;
}

const INPUT_FIELDS: InputField[] = [
  {
    id: "fullName",
    name: "fullName",
    type: "text",
    placeholder: "Full name",
    autoComplete: "name",
    ariaLabel: "Full name",
  },
  {
    id: "email",
    name: "email",
    type: "email",
    placeholder: "Enter your email",
    autoComplete: "email",
    ariaLabel: "Email address",
  },
  {
    id: "password",
    name: "password",
    type: "password",
    placeholder: "Create password",
    autoComplete: "new-password",
    ariaLabel: "Password",
  },
  {
    id: "confirmPassword",
    name: "confirmPassword",
    type: "password",
    placeholder: "Confirm password",
    autoComplete: "new-password",
    ariaLabel: "Confirm password",
  },
];

export default function SignUp() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted with data:", formData);
  };

  const handleSocialSignUp = async (provider: string) => {
    console.log(`Signing up with ${provider}`);
  };

  return (
    <div className=" flex items-center justify-center bg-background">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <header className="space-y-2 ">
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome to Subflow 👋
          </h1>
          <p className="text-muted-foreground">
            Smart. Secure. Subscription made easy.
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-3">
            {INPUT_FIELDS.map((field) => (
              <Input
                key={field.id}
                type={field.type}
                name={field.name}
                placeholder={field.placeholder}
                value={formData[field.name as keyof typeof formData]}
                onChange={handleChange}
                disabled={isLoading}
                className="w-full py-5"
                aria-label={field.ariaLabel}
                autoComplete={field.autoComplete}
              />
            ))}
          </div>

          <Button
            type="submit"
            className="w-full"
            variant="cyan"
            disabled={isLoading}
            onClick={() => router.push("selectrole")}
          >
            {isLoading ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">Or</span>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <LoginOption />
        </div>

        {/* Footer */}
        <p className="text-sm text-center text-muted-foreground">
          Already have an account?{" "}
          <Button variant="link" onClick={() => router.push("/login")}>
            Log In
          </Button>
        </p>
      </div>
    </div>
  );
}
