import { useContext } from "react";
import { ExpenseContext } from "../../context/ExpenseContext";
import CategoryCard from "../../component/CategoryCard/CategoryCard";
import { getCategorySpent } from "../../utils/expensesStatus";

function Categories() {
  const { expenses, categories } = useContext(ExpenseContext);
  return (
    <div>
      <div className="page-header">
        <div>
          <h2>Categories</h2>
          <p>How much you spent in each category, against its budget.</p>
        </div>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            name={category.name}
            color={category.color}
            budget={category.budget}
            spent={getCategorySpent(expenses, category.name)}
          />
        ))}
      </div>
    </div>
  );
}

export default Categories;
