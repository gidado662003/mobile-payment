import React from "react";
import { FaFacebook, FaGoogle, FaApple } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Button } from "../ui/button";

interface SocialOption {
  id: string;
  name: string;
  icon: React.ReactNode;
}

const SOCIAL_OPTIONS: SocialOption[] = [
  {
    id: "apple",
    name: "Apple",
    icon: <FaApple />,
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: <FaFacebook />,
  },
  {
    id: "google",
    name: "Google",
    icon: <FaGoogle />,
  },
];

function LoginOption() {
  const handleSocialLogin = (provider: string) => {
    console.log(`Logging in with ${provider}`);
  };

  return (
    <div className="flex flex-col gap-4">
      {SOCIAL_OPTIONS.map((option) => (
        <Button
          key={option.id}
          variant="ghost"
          className={`w-full border-text-secondary border`}
          onClick={() => handleSocialLogin(option.name)}
        >
          {option.icon}
          <span>Continue with {option.name}</span>
        </Button>
      ))}
    </div>
  );
}

export default LoginOption;
