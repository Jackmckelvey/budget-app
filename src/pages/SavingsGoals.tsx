import { savingsGoals } from "../data/savingsGoals";

function SavingsGoals() {
  const formatCurrency = (amount: number) => {
    return amount.toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
    });
  };

  return (
    <div className="mx-8 mt-5 max-w-4xl space-y-5">
      <section className="rounded-xl bg-white p-8 shadow">
        <h2 className="text-2xl font-bold text-gray-700">Savings Goals</h2>
        <p className="mt-2 text-gray-600">
          Track progress toward your financial goals.
        </p>
      </section>

      {savingsGoals.map((goal) => {
        const progress =
          goal.targetAmount > 0
            ? (goal.currentAmount / goal.targetAmount) * 100
            : 0;

        const safeProgress = Math.min(progress, 100);

        return (
          <section
            key={goal.id}
            className="rounded-xl bg-white p-8 shadow"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-gray-700">
                  {goal.name}
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Deadline: {goal.deadline}
                </p>
              </div>

              <p className="text-right font-semibold text-gray-700">
                {progress.toFixed(1)}%
              </p>
            </div>

            <div className="mt-4">
              <div className="mb-2 flex justify-between text-sm text-gray-600">
                <span>{formatCurrency(goal.currentAmount)} saved</span>
                <span>{formatCurrency(goal.targetAmount)} goal</span>
              </div>

              <div className="h-4 rounded-full bg-gray-200">
                <div
                  className="h-4 rounded-full bg-blue-500"
                  style={{ width: `${safeProgress}%` }}
                ></div>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}

export default SavingsGoals;