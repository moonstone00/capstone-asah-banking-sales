export default function Card({children, title}) {
  return (
    <div className="bg-white dark:bg-[#1e2336] p-6 rounded-xl shadow-2xl border border-gray-100 dark:border-[#2a2f42]">
      <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white border-b pb-2 border-blue-500/50">
        {title}
      </h2>
      {children}
    </div>
  );
}
