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
      bg: "bg-sky-800",
    },
    {
      title: "In Progress",
      value: 10,
      change: "+23%",
      icon: Check,
      positive: true,
      bg: "bg-teal-400",
    },
    {
      title: "Completed",
      value: 6,
      change: "+23%",
      icon: CheckCircle2,
      positive: true,
      bg: "bg-green-200 ",
    },
    {
      title: "Overdue",
      value: "02",
      change: "-8%",
      icon: AlertCircle,
      positive: true,
      bg: "bg-rose-200",
    },
  ];
  return (
    <section className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5  p-3">
      {stats.map((item) => {
        const Icon = item.icon;
        return (
          <div
            className={`${item.bg} gap-2 p-4 rounded cursor-pointer transition delay-150 duration-300 ease-in-out hover:-translate-y-2 outline outline-gray-400`}
          >
            <div className="flex justify-between items-center">
              <h1 className="text-gray-800 font-semibold">{item.title}</h1>

              <Icon
                size={28}
                className={item.title === "Overdue" ? "text-rose-700" : ""}
              />
            </div>
            <div className="flex justify-between items-center my-4">
              <h1
                className={`${item.title === "Overdue" ? "text-rose-800" : "text-gray-800"} text-2xl font-bold`}
              >
                {item.value}
              </h1>

              <p className="flex items-center gap-2 text-sm text-green-700">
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
    </section>
  );
};

export default StatCard;
