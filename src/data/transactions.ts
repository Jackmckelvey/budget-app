import type { Transaction } from "../types/Transaction";
//fake data currently

export const transactions: Transaction[] = [
  {
    id: 1,
    description: "Paycheck",
    amount: 1200,
    type: "income",
    category: "Income",
    date: "2026-06-18",
  },
  {
    id: 2,
    description: "Groceries",
    amount: 85,
    type: "expense",
    category: "Food",
    date: "2026-06-18",
  },
  {
    id: 3,
    description: "Gas",
    amount: 50,
    type: "expense",
    category: "Transportation",
    date: "2026-06-17",
  },
  {
    id: 4,
    description: "Streaming Service",
    amount: 15,
    type: "expense",
    category: "Subscriptions",
    date: "2026-06-15",
  },
];