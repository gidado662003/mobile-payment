"use client";
import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { FaHome, FaUsers, FaWallet, FaUser } from "react-icons/fa";

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  activeIcon: React.ReactNode;
  path: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    id: "home",
    label: "Home",
    icon: <FaHome className="h-5 w-5" />,
    activeIcon: <FaHome className="h-5 w-5" />,
    path: "/home",
  },
  {
    id: "groups",
    label: "Groups",
    icon: <FaUsers className="h-5 w-5" />,
    activeIcon: <FaUser className="h-5 w-5" />,
    path: "/groups",
  },
  {
    id: "wallet",
    label: "Wallet",
    icon: <FaWallet className="h-5 w-5" />,
    activeIcon: <FaWallet className="h-5 w-5" />,
    path: "/wallet",
  },
  {
    id: "profile",
    label: "Profile",
    icon: <FaUser className="h-5 w-5" />,
    activeIcon: <FaUser className="h-5 w-5" />,
    path: "/profile",
  },
];

interface NavWrapperProps {
  children: React.ReactNode;
}

export default function NavWrapper({ children }: NavWrapperProps) {
  const pathname = usePathname();
  const router = useRouter();

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-">
      <main className="flex-1 pb-20 overflow-y-auto">{children}</main>

      <nav className="fixed bottom-0 left-0 right-0 bg-background border-t border-border px-4 py-2 z-50">
        <div className="max-w-md mx-auto flex items-center justify-around">
          {NAV_ITEMS.map((item) => {
            const isActive =
              pathname === item.path || pathname.startsWith(item.path + "/");

            return (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.path)}
                className={`
                  flex cursor-pointer flex-col items-center gap-0.5 py-1 px-3 transition-all
                  ${
                    isActive
                      ? "text-[#3DD3E1]"
                      : "text-muted-foreground hover:text-foreground"
                  }
                `}
              >
                {isActive ? item.activeIcon : item.icon}
                <span
                  className={`
                  text-xs font-medium
                  ${isActive ? "text-[#3DD3E1]" : "text-muted-foreground"}
                `}
                >
                  {item.label}
                </span>
                {isActive && (
                  <div className="absolute -top-0.5 w-6 h-0.5 bg-[#3DD3E1] rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
