
import type { Project } from "../lib/data/projects";

interface ProjectDashboardProps {
  project: Project;
}

const chartValues = [35, 52, 43, 68, 55, 79, 64, 90, 73, 85, 70, 96];

export default function ProjectDashboard({
  project,
}: ProjectDashboardProps) {
  return (
    <div
      aria-label={`${project.name} illustrative dashboard with sample data`}
      className="overflow-hidden rounded-xl border border-slate-200 bg-white text-slate-800 shadow-2xl"
    >
      {/* Browser Window */}

      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-100 px-3 py-2.5">
        <span className="h-2 w-2 rounded-full bg-red-400" />
        <span className="h-2 w-2 rounded-full bg-amber-400" />
        <span className="h-2 w-2 rounded-full bg-green-400" />

        <div className="ml-3 flex-1 truncate rounded bg-white px-3 py-1 text-[9px] text-slate-500">
          {project.name} — Management Console
        </div>
      </div>

      <div className="flex min-h-[290px]">

        {/* Dashboard Sidebar */}

        <aside className="hidden w-[24%] shrink-0 bg-[#101827] p-3 text-white sm:block">

          <div className="mb-6 flex items-center gap-2">

            <div
              className="flex h-6 w-6 items-center justify-center rounded text-xs font-bold text-white"
              style={{ backgroundColor: project.color }}
            >
              {project.name.charAt(0)}
            </div>

            <span className="truncate text-[10px] font-bold">
              {project.name}
            </span>

          </div>

          <div className="space-y-2">

            {project.navigation.map((item, index) => (
              <div
                key={item}
                className={`truncate rounded px-2 py-2 text-[9px] ${
                  index === 0
                    ? "bg-white/10 text-white"
                    : "text-slate-400"
                }`}
              >
                {item}
              </div>
            ))}

          </div>

        </aside>

        {/* Dashboard Main Content */}

        <div className="min-w-0 flex-1 bg-[#F5F7FB] p-3">

          <div className="mb-3 flex items-center justify-between">

            <div>
              <p className="text-xs font-bold text-slate-900">
                Dashboard Overview
              </p>

              <p className="mt-1 text-[8px] text-slate-500">
                Business performance summary
              </p>
            </div>

            <span className="rounded border bg-white px-2 py-1 text-[8px] text-slate-500">
              Sample Data
            </span>

          </div>

          {/* Metric Cards */}

          <div className="grid grid-cols-3 gap-2">

            {project.metrics.map((metric) => (

              <div
                key={metric.label}
                className="rounded-md border border-slate-200 bg-white p-2"
              >
                <p className="text-[8px] text-slate-500">
                  {metric.label}
                </p>

                <p
                  className="mt-1 text-sm font-bold sm:text-lg"
                  style={{ color: project.color }}
                >
                  {metric.value}
                </p>
              </div>

            ))}

          </div>

          {/* Analytics Chart */}

          <div className="mt-3 rounded-md border border-slate-200 bg-white p-3">

            <p className="text-[10px] font-semibold text-slate-700">
              {project.chartTitle}
            </p>

            <div className="relative mt-3 flex h-20 items-end gap-1.5 border-b border-slate-200">

              {chartValues.map((value, index) => (
                <div
                  key={index}
                  className="flex-1 rounded-t-sm"
                  style={{
                    height: `${value}%`,
                    backgroundColor: project.color,
                    opacity: 0.4 + value / 170,
                  }}
                />
              ))}

            </div>

            <div className="mt-1 flex justify-between text-[7px] text-slate-400">
              <span>Jan</span>
              <span>Mar</span>
              <span>Jun</span>
              <span>Sep</span>
              <span>Dec</span>
            </div>

          </div>

          {/* Recent Activity */}

          <div className="mt-3 rounded-md border border-slate-200 bg-white p-2">

            <p className="mb-2 text-[10px] font-semibold">
              {project.tableTitle}
            </p>

            <table className="w-full table-fixed text-left text-[8px]">

              <thead className="bg-slate-100 text-slate-500">

                <tr>
                  {project.columns.map((column) => (
                    <th key={column} className="p-1.5 font-medium">
                      {column}
                    </th>
                  ))}
                </tr>

              </thead>

              <tbody>

                {project.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-slate-100">

                    <td className="truncate p-1.5">
                      {row[0]}
                    </td>

                    <td className="truncate p-1.5">
                      {row[1]}
                    </td>

                    <td className="p-1.5">

                      <span
                        className="inline-block rounded-full px-1.5 py-0.5 font-medium"
                        style={{
                          backgroundColor: `${project.color}15`,
                          color: "#334155",
                        }}
                      >
                        {row[2]}
                      </span>

                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );
}
