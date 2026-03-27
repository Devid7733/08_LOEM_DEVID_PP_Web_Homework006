"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  LogOut,
  Settings,
  ShoppingBag,
  Users,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";

const navigationItems = [
  { title: "Products", href: "/products", icon: ShoppingBag },
  { title: "Customer", href: "/customers", icon: Users },
  { title: "Categories", href: "/categories", icon: BookOpen },
  { title: "Settings", href: "/settings", icon: Settings },
];

export function AppSidebar(props) {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="offcanvas" className="border-r-0" {...props}>
      <SidebarHeader className="px-5 py-10">
        <Link
          href="/"
          className="flex items-center gap-4 rounded-2xl transition-opacity hover:opacity-90"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-200 via-cyan-300 to-sky-400 text-white shadow-[0_14px_30px_rgba(56,189,248,0.35)]">
            <ShoppingBag className="h-5 w-5" />
          </div>

          <div>
            <p className="text-[1.65rem] font-black text-slate-900">
              <span className="text-cyan-300">HRD</span>{" "}
              <span className="text-blue-900">SHOP</span>
            </p>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
              Admin v2.0
            </p>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent className="px-5 py-12">
        <p className="px-3 text-xs font-extrabold uppercase tracking-[0.3em] text-slate-400">
          Main Menu
        </p>

        <SidebarMenu className="mt-8 gap-3">
          {navigationItems.map(({ title, href, icon: Icon }) => {
            const isActive = pathname === href;

            return (
              <SidebarMenuItem key={title}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  className="h-12 rounded-2xl px-3 text-base font-semibold text-slate-500 transition-all hover:bg-cyan-50 hover:text-slate-900 data-[active=true]:bg-cyan-200/80 data-[active=true]:text-slate-900 [&_svg]:h-5 [&_svg]:w-5"
                >
                  <Link href={href}>
                    <Icon />
                    <span>{title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>

      <SidebarFooter className="px-5 pb-6">
        <Link
          href="#sign-out"
          className="flex items-center gap-3 rounded-2xl px-3 py-3 text-base font-semibold text-red-500 transition hover:bg-red-50"
        >
          <LogOut className="h-5 w-5" />
          <span>Sign Out</span>
        </Link>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
