import type { ReactNode } from "react";

interface Props {
  title: string;
  value: number;
  icon: ReactNode;
}

export default function StatCard({
  title,
  value,
  icon,
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex justify-between items-center">

      <div>

        <p className="text-gray-500">
          {title}
        </p>

        <h1 className="text-4xl font-bold mt-2">
          {value}
        </h1>

      </div>

      <div className="bg-blue-100 p-4 rounded-full">
        {icon}
      </div>

    </div>
  );
}