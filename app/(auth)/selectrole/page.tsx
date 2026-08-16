"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { FaUser, FaBuilding, FaUserTie } from "react-icons/fa";
import { Checkbox } from "@/components/ui/checkbox";
const ROLES = [
  {
    id: "admin",
    name: "Admin",
    icon: <FaUserTie />,
    description:
      "Manage group subscriptions, invite members, and handle payments.",
  },
  {
    id: "member",
    name: "Member",
    icon: <FaUser />,
    description:
      "Join existing subscriptions, contribute payments, and track your status.",
  },
];

export default function SelectRole() {
  const [selectedRole, setSelectedRole] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {};

  return (
    <div className=" flex items-end justify-center bg-background ">
      <div className="w-full max-w-md space-y-6">
        <header className="space-y-2 text-center">
          <h1 className="text-3xl font-extrabold">Select Your Role</h1>
        </header>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            {ROLES.map((role) => (
              <button
                key={role.id}
                type="button"
                onClick={() => setSelectedRole(role.id)}
                className={`
                  w-full p-3 rounded-lg border-2 text-left transition-all flex items-center gap-3
                  ${
                    selectedRole === role.id
                      ? "border-primary bg-primary/5"
                      : "border-border hover:border-primary/50"
                  }
                `}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-medium">{role.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {role.description}
                    </p>
                  </div>
                  <div>
                    <Checkbox
                      checked={selectedRole === role.id}
                      onCheckedChange={() => setSelectedRole(role.id)}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>

          <Button
            type="submit"
            className="w-full"
            variant="cyan"
            disabled={!selectedRole || isLoading}
          >
            {isLoading ? "Processing..." : "Continue"}
          </Button>
        </form>
      </div>
    </div>
  );
}
