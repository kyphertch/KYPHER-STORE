export function StockBadge({ stock }: { stock: number }) {
  const style = stock === 0 ? "bg-red-100 text-red-900" : stock <= 5 ? "bg-amber-100 text-amber-900" : "bg-green-100 text-green-900";
  return (
    <span className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${style}`}>
      {stock === 0 ? "Out of stock" : `${stock} in stock`}
    </span>
  );
}
