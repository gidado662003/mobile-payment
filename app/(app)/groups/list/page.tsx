"use client";
import React, { useState } from "react";
import NavWrapper from "@/components/NavWrapper";
import { Input } from "@/components/ui/input";
import { PlusSquare, Search } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { FaArrowRight } from "react-icons/fa";
import { Button } from "@/components/ui/button";

interface Group {
  id: string;
  name: string;
  status: "paid" | "due";
  statusText: string;
  icon: string;
  month: string;
  color: string;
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
    color: "bg-orange-500",
  },
];

function Page() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredGroups = GROUPS.filter((group) =>
    group.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleCreateGroup = () => {
    console.log("Create new group");
  };

  const handleGroupClick = (groupId: string) => {
    console.log(`Navigate to group ${groupId}`);
  };

  return (
    <NavWrapper>
      <div className="w-full max-w-md mx-auto p-4 space-y-4 pb-20">
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Groups</h1>
            <p className="text-sm text-muted-foreground">
              These are your groups on Subflow.
            </p>
          </div>
          <button
            onClick={handleCreateGroup}
            className="p-2 rounded-lg hover:bg-muted transition-colors text-[#3DD3E1]"
          >
            <PlusSquare className="h-6 w-6" />
          </button>
        </header>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search groups by name"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 rounded-4xl"
          />
        </div>

        <section className="space-y-3">
          {filteredGroups.length === 0 ? (
            <div className="text-center py-8 border-2 border-dashed border-border rounded-xl">
              <p className="text-muted-foreground">No groups found</p>
              <Button
                variant="link"
                className="text-[#3DD3E1]"
                onClick={handleCreateGroup}
              >
                Create a group
              </Button>
            </div>
          ) : (
            filteredGroups.map((group) => (
              <button
                key={group.id}
                onClick={() => handleGroupClick(group.id)}
                className="w-full p-4 rounded-xl border border-border bg-background hover:border-[#3DD3E1] hover:shadow-md transition-all duration-200 flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={group.icon} alt={group.name} />
                    <AvatarFallback className={group.color}>
                      {group.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>

                  <div className="text-left">
                    <p className="font-medium text-sm">{group.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span>{group.statusText}</span>
                      <span className="text-xs text-muted-foreground">
                        ( {group.month})
                      </span>
                    </div>
                  </div>
                </div>

                <FaArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-[#3DD3E1] group-hover:translate-x-1 transition-all" />
              </button>
            ))
          )}
        </section>
      </div>
    </NavWrapper>
  );
}

export default Page;
