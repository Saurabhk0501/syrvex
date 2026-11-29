"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  UserPlus,
  CheckCircle,
  Clock,
  Search,
  LogOut,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";

const statuses = [
  "New",
  "Contacted",
  "In Discussion",
  "Proposal Sent",
  "Negotiation",
  "Converted",
  "Rejected",
  "Closed",
];

type Enquiry = {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  companyName?: string;
  service: string;
  budget?: string;
  timeline?: string;
  country?: string;
  message?: string;
  status: number;
  createdAt: string;
};

type Dashboard = {
  totalEnquiries: number;
  newLeads: number;
  inProgress: number;
  converted: number;
};

type PaginatedResult = {
  items: Enquiry[];
  totalCount: number;
  totalPages: number;
};

const inputClass =
  "rounded-xl border border-white/10 bg-[#080D1B] px-4 py-3 text-sm text-white outline-none focus:border-violet-500";

export default function AdminDashboardPage() {
  const router = useRouter();

  const [dashboard, setDashboard] = useState<Dashboard | null>(null);
  const [items, setItems] = useState<Enquiry[]>([]);
  const [selected, setSelected] = useState<Enquiry | null>(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState("");
  const [error, setError] = useState("");

  const api = useCallback(async (
    url: string,
    options?: RequestInit
  ) => {
    const response = await fetch(`/api/admin/${url}`, {
      ...options,
      cache: "no-store",
    });

    if (response.status === 401) {
      router.replace("/admin/login");
      throw new Error("Session expired. Please sign in.");
    }

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Request failed.");
    }

    return data;
  }, [router]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const params = new URLSearchParams({
        pageNumber: String(page),
        pageSize: "10",
        search,
      });

      if (status) params.set("status", status);

      const [stats, result] = await Promise.all([
        api("dashboard"),
        api(`enquiries?${params}`),
      ]) as [Dashboard, PaginatedResult];

      setDashboard(stats);
      setItems(result.items);
      setTotalPages(Math.max(1, result.totalPages));
      setTotalCount(result.totalCount);

    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load data.");
    } finally {
      setLoading(false);
    }
  }, [api, page, search, status]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadData();
    }, 350);

    return () => clearTimeout(timer);
  }, [loadData]);

  async function updateStatus(id: string, value: number) {
    setSavingId(id);
    setError("");

    try {
      await api(`enquiries/${id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: value }),
      });

      setSelected(current =>
        current?.id === id
          ? { ...current, status: value }
          : current
      );

      await loadData();

    } catch (err) {
      setError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setSavingId("");
    }
  }

  async function viewDetails(id: string) {
    try {
      setSelected(await api(`enquiries/${id}`));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load details.");
    }
  }

  async function logout() {
    try {
      await api("logout", { method: "POST" });
      router.replace("/admin/login");
      router.refresh();
    } catch {
      setError("Logout failed. Please try again.");
    }
  }

  const cards = [
    { label: "Total Enquiries", value: dashboard?.totalEnquiries, icon: Users, color: "text-violet-400" },
    { label: "New Leads", value: dashboard?.newLeads, icon: UserPlus, color: "text-blue-400" },
    { label: "In Progress", value: dashboard?.inProgress, icon: Clock, color: "text-yellow-400" },
    { label: "Converted", value: dashboard?.converted, icon: CheckCircle, color: "text-emerald-400" },
  ];

  return (
    <main className="min-h-screen bg-[#080D1B] text-white">

      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-[#111827] px-5 py-5 md:px-10">

        <div className="flex items-center gap-3">
          <LayoutDashboard className="text-violet-400" />

          <div>
            <h1 className="text-xl font-bold">SYRVEX ADMIN</h1>
            <p className="text-xs text-slate-400">Business Management Portal</p>
          </div>
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-2 rounded-xl border border-red-500/20 px-4 py-2 text-sm text-red-400 hover:bg-red-500/10"
        >
          <LogOut size={18} />
          Logout
        </button>

      </header>

      <div className="mx-auto max-w-[1600px] space-y-8 p-5 md:p-10">

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">Dashboard Overview</h2>
            <p className="mt-2 text-sm text-slate-400">
              Monitor and manage your customer enquiries.
            </p>
          </div>

          <button
            onClick={() => void loadData()}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-3 text-sm disabled:opacity-50"
          >
            <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {error && (
          <p role="alert" className="rounded-xl bg-red-500/10 p-4 text-sm text-red-400">
            {error}
          </p>
        )}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map(card => {
            const Icon = card.icon;

            return (
              <div key={card.label} className="rounded-2xl border border-white/10 bg-[#111827] p-6">

                <Icon size={25} className={card.color} />

                <p className="mt-4 text-sm text-slate-400">{card.label}</p>

                <p className={`mt-2 text-4xl font-bold ${card.color}`}>
                  {card.value ?? "—"}
                </p>

              </div>
            );
          })}
        </div>

        <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#111827]">

          <div className="border-b border-white/10 p-6">

            <h3 className="text-xl font-bold">Customer Enquiries</h3>

            <div className="mt-5 flex flex-wrap gap-3">

              <div className="relative flex-1">
                <Search size={18} className="absolute left-4 top-3.5 text-slate-500" />

                <input
                  aria-label="Search enquiries"
                  value={search}
                  onChange={e => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  maxLength={150}
                  placeholder="Search name, email, company..."
                  className={`${inputClass} w-full pl-12`}
                />
              </div>

              <select
                aria-label="Filter by status"
                value={status}
                onChange={e => {
                  setStatus(e.target.value);
                  setPage(1);
                }}
                className={inputClass}
              >
                <option value="">All Statuses</option>

                {statuses.map((name, index) => (
                  <option key={name} value={index + 1}>
                    {name}
                  </option>
                ))}
              </select>

            </div>

          </div>

          <div className="overflow-x-auto">

            <table className="w-full min-w-[900px] text-left text-sm">

              <thead className="bg-white/5 text-slate-400">
                <tr>
                  {["Customer", "Service", "Budget", "Status", "Date", "Action"].map(h => (
                    <th key={h} className="p-5 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>

              <tbody>

                {loading ? (
                  <tr>
                    <td colSpan={6} className="p-10 text-center text-slate-400">
                      Loading enquiries...
                    </td>
                  </tr>
                ) : items.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="p-10 text-center text-slate-400">
                      No enquiries found.
                    </td>
                  </tr>
                ) : items.map(item => (
                  <tr key={item.id} className="border-t border-white/5 hover:bg-white/5">

                    <td className="p-5">
                      <p className="font-semibold">{item.fullName}</p>
                      <p className="mt-1 text-xs text-slate-400">{item.email}</p>
                    </td>

                    <td className="p-5">{item.service}</td>

                    <td className="p-5 text-slate-400">{item.budget || "—"}</td>

                    <td className="p-5">
                      <select
                        aria-label={`Status for ${item.fullName}`}
                        value={item.status}
                        disabled={savingId !== ""}
                        onChange={e => void updateStatus(item.id, Number(e.target.value))}
                        className={`${inputClass} py-2`}
                      >
                        {statuses.map((name, index) => (
                          <option key={name} value={index + 1}>
                            {name}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="p-5 text-slate-400">
                      {new Date(item.createdAt).toLocaleDateString("en-IN")}
                    </td>

                    <td className="p-5">
                      <button
                        onClick={() => void viewDetails(item.id)}
                        className="rounded-lg bg-violet-500/10 px-4 py-2 text-violet-400 hover:bg-violet-500/20"
                      >
                        View Details
                      </button>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 p-5">

            <p className="text-sm text-slate-400">
              {totalCount} enquiries · Page {page} of {totalPages}
            </p>

            <div className="flex gap-2">

              <button
                aria-label="Previous page"
                disabled={page <= 1 || loading}
                onClick={() => setPage(p => p - 1)}
                className="rounded-lg border border-white/10 p-2 disabled:opacity-30"
              >
                <ChevronLeft />
              </button>

              <button
                aria-label="Next page"
                disabled={page >= totalPages || loading}
                onClick={() => setPage(p => p + 1)}
                className="rounded-lg border border-white/10 p-2 disabled:opacity-30"
              >
                <ChevronRight />
              </button>

            </div>
          </div>

        </section>

      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-5">

          <div role="dialog" aria-modal="true" aria-label="Customer enquiry details" className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#111827] p-7">

            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold">Customer Details</h3>

              <button aria-label="Close details" onClick={() => setSelected(null)}>
                <X />
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              {[
                ["Full Name", selected.fullName],
                ["Email", selected.email],
                ["Phone", selected.phone],
                ["Company", selected.companyName],
                ["Service", selected.service],
                ["Budget", selected.budget],
                ["Timeline", selected.timeline],
                ["Country", selected.country],
                ["Status", statuses[selected.status - 1]],
              ].map(([label, value]) => (
                <div key={label}>
                  <p className="text-xs text-slate-400">{label}</p>
                  <p className="mt-1 break-words">{value || "—"}</p>
                </div>
              ))}

            </div>

            <div className="mt-6 rounded-xl bg-[#080D1B] p-5">
              <p className="mb-3 text-sm font-semibold">Project Requirements</p>
              <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-400">
                {selected.message || "No description available."}
              </p>
            </div>

          </div>

        </div>
      )}

    </main>
  );
}
