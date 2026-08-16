import React from "react";
import AdminNavWrapper from "@/components/admin/AdminNavWrapper";
import {
  Bell,
  Wallet,
  TrendingUp,
  TrendingDown,
  Users,
  UserPlus,
  Share2,
  PlusCircle,
  ArrowUpRight,
  User,
  UserCheck,
  UserX,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const activityData = [
  { title: "Health Insurance", value: 12, max: 25 },
  { title: "Monthly Dues", value: 20, max: 25 },
];

function Page() {
  return (
    <AdminNavWrapper>
      <div className="w-full max-w-md mx-auto space-y-6 pb-20">
        {/* Header */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Hi 👋🏼, Chairman Yusuf</h1>
            <p className="text-sm text-muted-foreground">Welcome back!</p>
          </div>
          <div className="relative">
            <Bell className="h-5 w-5 text-muted-foreground" />
            <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500 border-2 border-background" />
          </div>
        </header>

        {/* Collected Card */}
        <section className="p-4 rounded-xl bg-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Collected</p>
              <p className="text-3xl font-bold mt-1">₦150,000</p>
              <p className="text-xs opacity-80 mt-1">This month</p>
            </div>
            <div className="p-3 rounded-full bg-white/20 backdrop-blur-sm">
              <Wallet className="h-6 w-6" />
            </div>
          </div>
        </section>

        {/* Stats Row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingUp className="h-4 w-4 text-green-500" />
              <p className="text-xs font-medium">Spent</p>
            </div>
            <p className="text-xl font-bold mt-1">₦80,000</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              for this month
            </p>
          </div>

          <div className="p-4 rounded-xl border border-border bg-card">
            <div className="flex items-center gap-2 text-muted-foreground">
              <TrendingDown className="h-4 w-4 text-red-500" />
              <p className="text-xs font-medium">Outstanding</p>
            </div>
            <p className="text-xl font-bold mt-1">₦40,000</p>
            <p className="text-xs text-muted-foreground mt-0.5">
              for this month
            </p>
          </div>
        </div>

        {/* Active Duties */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="font-semibold">Active Duties</p>
            <Button variant="link" className="text-[#3DD3E1]">
              View All
            </Button>
          </div>

          <div className="space-y-4">
            {activityData.map((item, index) => (
              <div key={index} className="space-y-1">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{item.title}</span>
                  <span className="text-muted-foreground">
                    {item.value}/{item.max}
                  </span>
                </div>
                <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#3DD3E1] rounded-full transition-all"
                    style={{ width: `${(item.value / item.max) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="p-4 ">
          <div className="flex items-center gap-2 mb-4">
            <h2 className="font-semibold">Members Snapshot</h2>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold">25</p>
              <p className="text-xs text-muted-foreground">Total Members</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-green-600">20</p>
              <p className="text-xs text-muted-foreground">Active Members</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-red-600">5</p>
              <p className="text-xs text-muted-foreground">Inactive</p>
            </div>
          </div>
        </section>
        <section>
          <h2 className="font-semibold">Quick Actions</h2>

          <div className="grid grid-cols-3 gap-3">
            <button className="p-4 rounded-xl border border-border bg-card hover:border-[#3DD3E1] hover:shadow-md transition-all text-center">
              <div className="flex flex-col items-center gap-2">
                <div className="p-2 rounded-full bg-[#3DD3E1]/10 text-[#3DD3E1]">
                  <PlusCircle className="h-5 w-5" />
                </div>
                <p className="text-xs font-medium">Create Due</p>
              </div>
            </button>

            <button className="p-4 rounded-xl border border-border bg-card hover:border-[#3DD3E1] hover:shadow-md transition-all text-center">
              <div className="flex flex-col items-center gap-2">
                <div className="p-2 rounded-full bg-orange-500/10 text-orange-500">
                  <ArrowUpRight className="h-5 w-5" />
                </div>
                <p className="text-xs font-medium">Withdraw</p>
              </div>
            </button>

            <button className="p-4 rounded-xl border border-border bg-card hover:border-[#3DD3E1] hover:shadow-md transition-all text-center">
              <div className="flex flex-col items-center gap-2">
                <div className="p-2 rounded-full bg-purple-500/10 text-purple-500">
                  <Share2 className="h-5 w-5" />
                </div>
                <p className="text-xs font-medium">Share Link</p>
              </div>
            </button>
          </div>
        </section>
      </div>
    </AdminNavWrapper>
  );
}

export default Page;
