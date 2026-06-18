type Transaction = {
  id: number;
  type: "income" | "expense";
  amount: number;
  category: string;
  description: string;
  date: string;
};

const transactions: Transaction[] = [
  {
    id: 1,
    type: "income",
    amount: 1200,
    category: "Paycheck",
    description: "job paycheck",
    date: "2026-06-01",
  },
  {
    id: 2,
    type: "expense",
    amount: 85,
    category: "Food",
    description: "Groceries",
    date: "2026-06-03",
  },
  {
    id: 3,
    type: "expense",
    amount: 50,
    category: "Gas",
    description: "Filled up gas tank",
    date: "2026-06-05",
  },
  {
    id: 4,
    type: "expense",
    amount: 15,
    category: "Subscription",
    description: "Streaming service",
    date: "2026-06-07",
  },
];

function App() {
  return (
    <main className="min-h-screen bg-slate-100 p-8">
      <section className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow">
        <h1 className="text-3xl font-bold text-slate-900">Budget App</h1>
        <p className="mt-2 text-slate-600">
          Track your income, expenses, and savings.
        </p>

        <section className="mt-8">
          <h2 className="text-xl font-semibold text-slate-900">
            Recent Transactions
          </h2>

          <div className="mt-4 space-y-3">
            {transactions.map((transaction) => (
              <div
                key={transaction.id}
                className="flex items-center justify-between rounded-lg border border-slate-200 p-4"
              >
                <div>
                  <p className="font-medium text-slate-900">
                    {transaction.description}
                  </p>
                  <p className="text-sm text-slate-500">
                    {transaction.category} • {transaction.date}
                  </p>
                </div>

                <p
                  className={
                    transaction.type === "income"
                      ? "font-semibold text-green-600"
                      : "font-semibold text-red-600"
                  }
                >
                  {transaction.type === "income" ? "+" : "-"}$
                  {transaction.amount}
                </p>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}

export default App;