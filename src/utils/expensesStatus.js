export function getCategorySpent(expense, categoryName) {
  const categoryExpences = expense.filter(
    (expense) => expense.category === categoryName,
  );

  return categoryExpences.reduce((sum, expense) => sum + expense.amount, 0);
}
