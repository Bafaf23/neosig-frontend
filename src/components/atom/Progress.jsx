export default function Progress({ data }) {
  if (!data) {
    return (
      <div className="flex w-full h-full justify-center items-center">
        <p className="text-3xl text-zinc-300 font-bold">En construccion</p>
      </div>
    );
  }
  return (
    <div className="space-y-5">
      {data.map((item, index) => {
        const percentage = Math.min(
          Math.max(Number(item.percentage) || 0, 0),
          100,
        );

        return (
          <div key={index} className="space-y-1">
            <div className="flex justify-between items-center text-sm">
              <span className="font-medium text-zinc-700">{item.label}</span>
              <span className="font-bold text-zinc-900">{percentage}%</span>
            </div>

            <div className="w-full h-2.5 bg-zinc-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-primery rounded-full transition-all duration-500 ease-out"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
