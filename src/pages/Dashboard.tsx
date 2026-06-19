//importing fake data to build out
import { transactions } from "../data/transactions";

//calculations for like widgets
const totalIncome = transactions
  .filter((transaction) => transaction.type === "income")
  .reduce((sum, transaction) => sum + transaction.amount, 0);

const totalExpenses = transactions
  .filter((transaction) => transaction.type === "expense")
  .reduce((sum, transaction) => sum + transaction.amount, 0);

const remainingBalance = totalIncome - totalExpenses;

//currency formator
const formatCurrency = (amount: number) => {
  return amount.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });
};

const spendingByCategory = transactions
  .filter((transaction) => transaction.type === "expense")
  .reduce<Record<string, number>>((totals, transaction) => {
    totals[transaction.category] =
      (totals[transaction.category] || 0) + transaction.amount;

    return totals;
  }, {});

function Dashboard() {
    return (
        <div>
            <section className="mx-8 mt-5 max-w-4xl rounded-xl bg-white p-8 shadow">
                <h2 className="text-2xl font-bold text-gray-700">Dashboard</h2>

            {/*Cards to showcase basic money in money out */}
                <div className="mt-4 grid gap-4 md:grid-cols-3">
                    <div className="rounded-lg bg-green-50 p-4">
                        <p className="text-sm text-gray-600">Income</p>
                        <p className="mt-1 text-2xl font-bold text-green-600">
                        {formatCurrency(totalIncome)}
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
                    </div>
            </section>

            <section className="mx-8 mt-5 rounded-lg bg-gray-50 p-4">
                <h3 className="text-xl font-bold text-gray-700">
                    Spending Breakdown
                </h3>

                <div className="mt-3 space-y-2">
                    {Object.entries(spendingByCategory).map(([category, amount]) => {
                        const percentage =
                            totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0;

                        return (
                            <div
                            key={category}
                            className="flex items-center justify-between rounded-lg bg-white p-3"
                            >
                            <p className="font-semibold text-gray-700">{category}</p>

                            <div className="text-right">
                                <p className="font-semibold text-red-600">
                                {formatCurrency(amount)}
                                </p>
                                <p className="text-sm text-gray-500">
                                {percentage.toFixed(1)}%
                                </p>
                            </div>
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}

export default Dashboard;