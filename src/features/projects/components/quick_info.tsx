import type { ReactNode } from "react";

interface QuickInfoProps {
  title: string;
  icon: ReactNode;
  date: string;
}

export const QuickInfo = ({ title, icon, date }: QuickInfoProps) => {
  return (
    <div className="flex items-center gap-5">
      {/* Icon */}
      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-sky-100 text-sky-800">
        {icon}
      </div>

      {/* Information */}
      <div className="flex flex-col gap-1">
        <span className="text-sm font-semibold text-gray-400">{title}</span>

        <span className="font-semibold text-gray-700">{date}</span>
      </div>
    </div>
  );
};
