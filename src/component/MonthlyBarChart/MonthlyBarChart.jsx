import { BarChart, Bar, XAxis } from "recharts";

function MonthlyBarChart({ data }) {
  return (
    <BarChart width={500} height={250} data={data}>
      <XAxis dataKey="month" />
      <Bar dataKey="total" fill="#4f46e5" />
    </BarChart>
  );
}

export default MonthlyBarChart;
