export function getCategorySpent(expense, categoryName) {
  const categoryExpences = expense.filter(
    (expense) => expense.category === categoryName,
  );

  return categoryExpences.reduce((sum, expense) => sum + expense.amount, 0);
}

export function getMonthlyTotals(expenses, numberOfMonths = 6) {
  const today = new Date();
  const result = [];

  for (let i = numberOfMonths - 1; i >= 0; i--) {
    const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const monthExpenses = expenses.filter((expense) =>
      expense.date.startsWith(monthKey),
    );

    result.push({
      month: date.toLocaleDateString("en-IN", { month: "short" }),
      total: monthExpenses.reduce((sum, expense) => sum + expense.amount, 0),
    });
  }

  return result;
}

export function getCategoryTotals(expenses, categories) {
  return categories
    .map((category) => ({
      name: category.name,
      color: category.color,
      total: getCategorySpent(expenses, category.name),
    }))
    .filter((item) => item.total > 0);
}
