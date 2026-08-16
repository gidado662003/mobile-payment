"use client";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FaArrowRight } from "react-icons/fa";
import { Button } from "../ui/button";
import { useRouter } from "next/navigation";

interface Group {
  id: string;
  name: string;
  status: "paid" | "due";
  statusText: string;
  icon: string;
  month?: string;
  color?: string;
}

const GROUPS: Group[] = [
  {
    id: "1",
    name: "Lagos Book Club",
    status: "paid",
    statusText: "Paid",
    icon: "https://github.com/shadcn.png",
    month: "May",
    color: "bg-blue-500",
  },
  {
    id: "2",
    name: "Tech Innovators",
    status: "due",
    statusText: "Due",
    icon: "https://github.com/shadcn.png",
    month: "June",
    color: "bg-purple-500",
  },
  {
    id: "3",
    name: "Nollywood Fanatics",
    status: "paid",
    statusText: "Paid",
    icon: "https://github.com/shadcn.png",
    month: "May",
    color: "bg-green-500",
  },
  {
    id: "4",
    name: "Afrobeat Dance Crew",
    status: "due",
    statusText: "Due",
    icon: "https://github.com/shadcn.png",
    month: "May",
    color: "bg-green-500",
  },
];

function FeaturedGroups() {
  const router = useRouter();
  const handleViewAll = () => {
    console.log("Navigate to all groups");
    router.push("/groups/list");
  };

  const handleGroupClick = (groupId: string) => {
    console.log(`Navigate to group ${groupId}`);
    router.push(`groups/${groupId}`);
  };

  return (
    <div className="w-full max-w-md space-y-4">
      <header className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Featured Groups</h1>
        <Button
          variant="link"
          className="text-[#3DD3E1] hover:text-[#3DD3E1]/80"
          onClick={handleViewAll}
        >
          View All
        </Button>
      </header>

      <section className="space-y-3">
        {GROUPS.map((group) => (
          <div
            key={group.id}
            onClick={() => handleGroupClick(group.id)}
            className="w-full p-4 rounded-xl border border-border bg-background hover:border-[#3DD3E1] hover:shadow-md transition-all duration-200 flex items-center justify-between group"
          >
            <button className="flex items-center gap-3 ">
              <Avatar className="h-12 w-12">
                <AvatarImage src={group.icon} alt={group.name} />
                <AvatarFallback className={group.color}>
                  {group.name.charAt(0)}
                </AvatarFallback>
              </Avatar>

              <div className="text-left">
                <p className="font-medium text-sm">{group.name}</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span
                    className={`
                    inline-flex items-center gap-1.5 text-xs font-medium
                   
                  `}
                  >
                    <span
                      className={`
                      inline-block h-1.5 w-1.5 rounded-full
                      ${group.status === "paid" ? "bg-[#3DD3E1]" : "bg-red-500"}
                    `}
                    />
                    {group.statusText}
                  </span>
                  {group.month && (
                    <span className="text-xs text-muted-foreground">
                      {group.month}
                    </span>
                  )}
                </div>
              </div>
            </button>

            <FaArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-[#3DD3E1] group-hover:translate-x-1 transition-all" />
          </div>
        ))}
      </section>
    </div>
  );
}

export default FeaturedGroups;
