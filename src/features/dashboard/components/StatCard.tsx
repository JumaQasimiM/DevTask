import {
  AlertCircle,
  ArrowDownRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  CheckSquare,
} from "lucide-react";

const StatCard = () => {
  const stats = [
    {
      title: "Total Tasks",
      value: 40,
      change: "+23%",
      icon: CheckSquare,
      positive: true,
      bg: "bg-gray-100",
    },
    {
      title: "In Progress",
      value: 10,
      change: "+23%",
      icon: Check,
      positive: true,
      bg: "bg-gray-100",
    },
    {
      title: "Completed",
      value: 6,
      change: "+23%",
      icon: CheckCircle2,
      positive: true,
      bg: "bg-gray-100 ",
    },
  ];
  return (
    <>
      {stats.map((item) => {
        const Icon = item.icon;
        return (
          <div
            className={`${item.bg} gap-2 p-4 rounded cursor-pointer transition delay-150 duration-300 ease-in-out hover:-translate-y-2 outline outline-gray-300 shadow`}
          >
            <div className="flex justify-between items-center">
              <h1 className="text-gray-700 font-semibold">{item.title}</h1>

              <Icon
                size={28}
                className={
                  item.title === "Completed"
                    ? "text-green-500"
                    : item.title === "In Progress"
                      ? "text-sky-400"
                      : ""
                }
              />
            </div>
            <div className="flex justify-between items-center my-4">
              <h1
                className={`${item.title === "Overdue" ? "text-rose-800" : "text-gray-800"} text-2xl font-bold`}
              >
                {item.value}
              </h1>

              <p className="flex items-center gap-1 text-sm text-green-600">
                {item.title === "Overdue" ? (
                  <ArrowDownRight size={16} className="text-rose-700" />
                ) : (
                  <ArrowUpRight size={16} />
                )}
                <span>{item.change}</span>
              </p>
            </div>
            <h1
              className={`${item.title === "Overdue" ? "text-rose-800" : "text-green-700"} text-sm md:text-sm font-semibold`}
            >
              Compared to last month
            </h1>
          </div>
        );
      })}
    </>
  );
};

export default StatCard;
