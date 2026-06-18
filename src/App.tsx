  //transaction base type
  type Transaction = { 
    id: number;
    description: string;
    amount: number;
    type: "income" | "expense";
    category: string;
    date: string;
  };

  //fake transactions
  const transactions: Transaction[] = [
  {
    id: 1,
    description: "Paycheck",
    amount: 1440,
    type: "income",
    category: "Income",
    date: "6/10/2026",
  },
  {
    id: 2,
    description: "Gas",
    amount: 180,
    type: "expense",
    category: "Transportation",
    date: "6/30/2026",
  },
  {
    id: 3,
    description: "Services",
    amount: 25,
    type: "expense",
    category: "Subscriptions",
    date: "6/1/2026",
  },
  {
    id: 4,
    description: "Going out",
    amount: 200,
    type: "expense",
    category: "Entertainment",
    date: "6/1/2026",
  },
  {
    id: 5,
    description: "Golf",
    amount: 50,
    type: "expense",
    category: "Entertainment",
    date: "6/1/2026",
  },
];

//index homepage
function App() {
  //calculate total savings
  const totalIncome = transactions
    .filter((transaction) => transaction.type === "income")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalExpenses = transactions
    .filter((transaction) => transaction.type === "expense")
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const remainingBalance = totalIncome - totalExpenses;

  //savings rate, check that its over 0 cause if not you just dont have anything to save
  const savingsRate = totalIncome > 0 ? (remainingBalance / totalIncome) * 100 : 0;

  //limit recent transactions shown
  const recentTransactions = transactions.slice(0, 3);

  //money formatter
  const formatCurrency = (amount: number) => {
    return amount.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });
  };



  return (
    <main className="min-h-screen pb-8 bg-blue-400">
      {/*card describing project, this is a funky way to write comments*/}
      <section className="w-full bg-gray-200 p-4 shadow sticky top-0">
        <h1 className="text-3xl font-bold text-gray-700">Budget App</h1>
        <p className="mt-2 text-gray-600">
          Track your income, expenses, and savings.
        </p>
      </section>

      {/*Total savings display*/}
      <section className="mx-8 mt-5 max-w-4xl rounded-xl bg-white p-8 shadow">
        <h2 className="text-2xl font-bold text-gray-700">Monthly Summary</h2>
        {/*Tailwind: use grid layout and stack on small screens, columns on bigger */}
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          <div className="rounded-lg bg-green-50 p-4">
            <p className="text-sm text-gray-600">Income</p>
            <p className="mt-1 text-2xl font-bold text-green-600">
              ${totalIncome}
            </p>
          </div>

          <div className="rounded-lg bg-red-50 p-4">
            <p className="text-sm text-gray-600">Expenses</p>
            <p className="mt-1 text-2xl font-bold text-red-600">
              {formatCurrency(totalExpenses)}
            </p>
          </div>

          <div className="rounded-lg bg-gray-100 p-4">
            <p className="text-sm text-gray-600">Remaining</p>
            <p className="mt-1 text-2xl font-bold text-gray-800">
              {formatCurrency(remainingBalance)}
            </p>
          </div>

          <div className="rounded-lg bg-blue-50 p-4">
            <p className="text-sm text-gray-600">Savings Rate</p>
            <p className="mt-1 text-2xl font-bold text-blue-600">
              {savingsRate.toFixed(1)}%
            </p>
          </div>
        </div>
      </section>


      <section className="mx-4 mt-5 max-w-4xl">
        <h2 className="text-2xl font-bold text-gray-900">
          Recent Transactions
        </h2>
      </section>

      {/*Cards to display transactions*/}
      {recentTransactions.map((transaction) => (
        <section key={transaction.id} className="mx-8 mt-5 max-w-4xl rounded-xl bg-white p-8 shadow">
          <h2 className="text-2xl font-bold text-gray-700">
            Transaction: {transaction.description}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Category: {transaction.category}
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Date: {transaction.date}
          </p>
          <p className={transaction.type === "income" ? "mt-2 font-semibold text-green-600" : "mt-2 font-semibold text-red-600"}>
            {transaction.type === "income" ? "+" : "-"}{formatCurrency(transaction.amount)}
          </p>
        </section>
      ))}
    </main>
  );
}

export default App;