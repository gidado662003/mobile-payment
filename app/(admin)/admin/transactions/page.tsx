"use client";
import React, { useState } from "react";
import AdminNavWrapper from "@/components/admin/AdminNavWrapper";
import {
  Search,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
  ChevronDown,
  Calendar,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Transaction {
  id: string;
  type: "contribution" | "withdrawal";
  user: string;
  amount: number;
  time: string;
  date: string;
  status: "completed" | "pending" | "failed";
}

const transactions: Transaction[] = [
  {
    id: "1",
    type: "contribution",
    user: "Adebayo Adekunle",
    amount: 20000,
    time: "10:45 AM",
    date: "Today, 23rd April 2024",
    status: "completed",
  },
  {
    id: "2",
    type: "withdrawal",
    user: "Emergency Withdrawal",
    amount: -10000,
    time: "09:12 AM",
    date: "Today, 23rd April 2024",
    status: "pending",
  },
  {
    id: "3",
    type: "contribution",
    user: "Chioma Nwosu",
    amount: 15000,
    time: "02:30 PM",
    date: "Today, 23rd April 2024",
    status: "completed",
  },
  {
    id: "4",
    type: "contribution",
    user: "Oluwaseun Adeyemi",
    amount: 12000,
    time: "11:20 AM",
    date: "Yesterday, 22nd April 2024",
    status: "completed",
  },
];

function TransactionsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");

  const filteredTransactions = transactions.filter((tx) => {
    const matchesSearch =
      tx.user.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.amount.toString().includes(searchQuery);
    const matchesTab =
      activeTab === "all" ||
      (activeTab === "contributions" && tx.type === "contribution") ||
      (activeTab === "withdrawals" && tx.type === "withdrawal");
    return matchesSearch && matchesTab;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-400";
      case "pending":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-950/30 dark:text-yellow-400";
      case "failed":
        return "bg-red-100 text-red-700 dark:bg-red-950/30 dark:text-red-400";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <span className="h-1.5 w-1.5 rounded-full bg-green-500" />;
      case "pending":
        return <span className="h-1.5 w-1.5 rounded-full bg-yellow-500" />;
      case "failed":
        return <span className="h-1.5 w-1.5 rounded-full bg-red-500" />;
      default:
        return null;
    }
  };

  return (
    <AdminNavWrapper>
      <div className="w-full max-w-md mx-auto space-y-4 pb-20">
        <header>
          <h1 className="text-2xl font-bold">Transactions</h1>
          <p className="text-sm text-muted-foreground">
            View all your group transactions
          </p>
        </header>

        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by member, amount"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button variant="outline" className="px-5 py-5 gap-2">
            <Filter className="h-4 w-4" />
            <span className="">Filters</span>
          </Button>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all" onClick={() => setActiveTab("all")}>
              All
            </TabsTrigger>
            <TabsTrigger
              value="contributions"
              onClick={() => setActiveTab("contributions")}
            >
              Contributions
            </TabsTrigger>
            <TabsTrigger
              value="withdrawals"
              onClick={() => setActiveTab("withdrawals")}
            >
              Withdrawals
            </TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Date Group */}
        {filteredTransactions.length > 0 && (
          <div className="space-y-4">
            {/* Group by date */}
            {[
              "Today, 23rd April 2024",
              "Yesterday, 22nd April 2024",
              "21st April 2024",
            ].map((date) => {
              const dateTransactions = filteredTransactions.filter(
                (tx) => tx.date === date,
              );
              if (dateTransactions.length === 0) return null;

              return (
                <div key={date} className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">
                    {date}
                  </p>
                  <div className="space-y-2">
                    {dateTransactions.map((tx) => (
                      <div
                        key={tx.id}
                        className="p-3 rounded-lg border border-border bg-card hover:border-[#3DD3E1] transition-all"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div
                              className={`p-2 rounded-full ${
                                tx.type === "contribution"
                                  ? "bg-green-500/10 text-green-500"
                                  : "bg-red-500/10 text-red-500"
                              }`}
                            >
                              {tx.type === "contribution" ? (
                                <ArrowUpRight className="h-4 w-4" />
                              ) : (
                                <ArrowDownRight className="h-4 w-4" />
                              )}
                            </div>
                            <div>
                              <p className="text-sm font-medium">{tx.user}</p>
                              <div className="flex items-center gap-2 mt-0.5">
                                <span
                                  className={`text-xs font-medium ${
                                    tx.type === "contribution"
                                      ? "text-green-600"
                                      : "text-red-600"
                                  }`}
                                >
                                  {tx.type === "contribution" ? "+" : "-"}₦
                                  {Math.abs(tx.amount).toLocaleString()}
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  •
                                </span>
                                <span className="text-xs text-muted-foreground">
                                  {tx.time}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Badge
                            className={`${getStatusColor(tx.status)} flex items-center gap-1`}
                          >
                            {getStatusIcon(tx.status)}
                            {tx.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {filteredTransactions.length === 0 && (
          <div className="text-center py-12 border-2 border-dashed border-border rounded-xl">
            <div className="flex justify-center mb-4">
              <div className="p-4 rounded-full bg-muted">
                <Search className="h-8 w-8 text-muted-foreground" />
              </div>
            </div>
            <p className="text-muted-foreground">No transactions found</p>
            <p className="text-sm text-muted-foreground mt-1">
              Try adjusting your search or filters
            </p>
          </div>
        )}
      </div>
    </AdminNavWrapper>
  );
}

export default TransactionsPage;
