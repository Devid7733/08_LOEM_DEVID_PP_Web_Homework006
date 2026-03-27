import React from 'react'
import {
  Bell,
  ShoppingCart,
} from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import AdminMenu from "./AdminMenu";
export default function TopHeader() {
  return (
    <header>
      <div className="flex  items-center justify-between gap-4 px-4 ">
        <div className="flex items-center gap-4">
          <SidebarTrigger className="h-10 w-10 rounded-xl border border-slate-200 text-slate-600" />
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="h-10 w-10 items-center justify-center rounded-full text-slate-500"
          >
            <Bell className="h-5 w-5" />
          </button>

          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-slate-500 "
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute right-0 top-0 flex h-5  items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
              3
            </span>
          </button>

          <AdminMenu />
        </div>
      </div>
    </header>
  )
}
