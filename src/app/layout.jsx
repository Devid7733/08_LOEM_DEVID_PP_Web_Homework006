import "./globals.css";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import TopHeader from "./components/TopHeader";


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SidebarProvider>
          <AppSidebar />
          <SidebarInset>
            <TopHeader></TopHeader>
            {children}
          </SidebarInset>
        </SidebarProvider>
      </body>
    </html>
  );
}
