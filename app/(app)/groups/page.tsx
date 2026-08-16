"use client";
import React from "react";
import FeaturedGroups from "@/components/groups/FeaturedGroups";
import { FaWallet, FaCreditCard } from "react-icons/fa";
import NavWrapper from "@/components/NavWrapper";

export default function Page() {
  return (
    <NavWrapper>
      <div className="w-full max-w-md mx-auto space-y-6 p-4">
        <header className="space-y-1">
          <h1 className="text-2xl font-bold">Welcome, Yusuf 👋🏾</h1>
          <p className="text-sm text-muted-foreground">
            Subscription Payment Made Easy
          </p>
        </header>

        <section className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-xl border ">
            <div className="flex items-center gap-2 ">
              <FaWallet className="h-4 w-4" />
              <p className="text-xs font-medium">Paid Dues</p>
            </div>
            <p className="text-2xl font-bold  mt-1">₦80,000</p>
            <p className="text-xs ">for this month</p>
          </div>

          <div className="p-4 rounded-xl  border ">
            <div className="flex items-center gap-2 ">
              <FaCreditCard className="h-4 w-4" />
              <p className="text-xs font-medium">Outstanding</p>
            </div>
            <p className="text-2xl font-bold  mt-1">₦40,000</p>
            <p className="text-xs ">for this month</p>
          </div>
        </section>
        <FeaturedGroups />
      </div>
    </NavWrapper>
  );
}
