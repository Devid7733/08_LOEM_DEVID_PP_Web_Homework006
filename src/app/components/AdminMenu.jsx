"use client";

import { CreditCard, Settings, User } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export default function AdminMenu() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="flex items-center gap-3 rounded-2xl px-2 py-2 text-left transition hover:bg-slate-100"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border border-amber-200 font-black text-white ">
            AU
          </div>

          <div className="leading-tight">
            <p className="text-lg font-extrabold text-slate-800">Admin User</p>
            <p className="text-sm font-medium text-slate-400">KSHRD</p>
          </div>
        </button>
      </PopoverTrigger>

      <PopoverContent align="end" className="w-72 rounded-3xl p-3 shadow-xl">
        <div className="border-b border-slate-200 px-3 pb-3">
          <p className="text-lg font-bold text-slate-900">Admin User</p>
          <p className="text-sm text-slate-400">admin@hrdshop.com</p>
        </div>

        <div className="mt-3 space-y-1">
          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left font-medium text-slate-700 transition hover:bg-slate-100"
          >
            <User className="h-4 w-4 text-slate-500" />
            <span>My Profile</span>
          </button>

          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left font-medium text-slate-700 transition hover:bg-slate-100"
          >
            <CreditCard className="h-4 w-4 text-slate-500" />
            <span>Billing</span>
          </button>

          <button
            type="button"
            className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left font-medium text-slate-700 transition hover:bg-slate-100"
          >
            <Settings className="h-4 w-4 text-slate-500" />
            <span>Settings</span>
          </button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
