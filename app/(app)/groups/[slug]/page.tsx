"use client";
import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

import { MdCheckCircle, MdWarning, MdError } from "react-icons/md";

interface Due {
  title: string;
  amount: number;
  dueDate?: string;
  status: "unpaid" | "due" | "paid";
}

const DUES: Due[] = [
  {
    title: "Monthly Contribution",
    amount: 5150,
    dueDate: "Due: 30th June 2024",
    status: "unpaid",
  },
  {
    title: "Annual Project Levy",
    amount: 10250,
    dueDate: "Due: 15th June 2024",
    status: "due",
  },
  {
    title: "Monthly Contribution",
    amount: 5150,
    status: "paid",
  },
];

const statusConfig = {
  unpaid: {
    label: "Unpaid",
    icon: <MdError className="h-4 w-4" />,
    className: "bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400",
    dotColor: "bg-red-500",
  },
  due: {
    label: "Due",
    icon: <MdWarning className="h-4 w-4" />,
    className:
      "bg-#FEF9C3 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400",
    dotColor: "bg-yellow-500",
  },
  paid: {
    label: "Paid",
    icon: <MdCheckCircle className="h-4 w-4" />,
    className:
      "bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400",
    dotColor: "bg-green-500",
  },
};

function Page() {
  const handleBack = () => {
    console.log("Go back");
  };

  const handleViewAllDues = () => {
    console.log("View all dues");
  };

  const handlePayDue = (dueTitle: string) => {
    console.log(`Pay due: ${dueTitle}`);
  };

  return (
    <div className="w-full max-w-md mx-auto p-4 space-y-6 pb-20">
      <header className="flex items-center gap-4">
        <Avatar className="h-16 w-16">
          <AvatarImage src="" alt="Group avatar" />
          <AvatarFallback className="bg-[#3DD3E1] text-white text-lg">
            AN
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-xl font-bolder">Action Group of Nigeria</h1>
        </div>
      </header>
      <section className="p-4  bg-[#BFDBFE] text-black border border-border">
        <p className="text-sm  leading-relaxed">
          This group is for young professionals dedicated to community
          development and national progress. We organize monthly meetings and
          special projects.
        </p>
      </section>
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-semibold">Dues This Period</p>
            <p className="text-sm text-muted-foreground">
              These are the current dues for your group. Click any to view &
              pay.
            </p>
          </div>
        </div>

        {DUES.map((due, index) => {
          const status = statusConfig[due.status];

          return (
            <div
              key={index}
              onClick={() => handlePayDue(due.title)}
              className="w-full p-4 rounded-xl border border-border bg-background hover:border-[#3DD3E1] hover:shadow-md transition-all duration-200 text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex justify-between items-center gap-2">
                    <p className="font-medium font-DM Sans">{due.title}</p>
                    <p
                      className={`
                      text-xs px-2 py-0.5 rounded-full flex items-center gap-1
                      ${status.className}
                    `}
                    >
                      {status.label}
                    </p>
                  </div>
                  <div className="gap-4 mt-1">
                    <p className="text-sm text-gray-500 ">
                      ₦{due.amount.toLocaleString()} (incl platform fee)
                    </p>

                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      {due.dueDate}
                    </p>
                  </div>

                  <Button
                    variant={due.status === "paid" ? "secondary" : "cyan"}
                    className={`w-full ${due.status === "paid" ? "text-black" : "text-white"} mt-4`}
                  >
                    {due.status === "paid" ? "View Receipt" : "View & Pay"}
                  </Button>
                </div>
              </div>
            </div>
          );
        })}
      </section>
      <div className="text-center">
        Need help?<Button variant="link">Contact your group admin.</Button>
      </div>
    </div>
  );
}

export default Page;
