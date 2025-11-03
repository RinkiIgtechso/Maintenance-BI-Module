"use client"

import { Home, Users, Wrench, Calendar, DollarSign, FileText, Package, TrendingUp } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import Image from "next/image"

const navigation = [
  { name: "Dashboard", href: "/", icon: Home },
  { name: "BI Mantenimiento", href: "/bi", icon: Wrench },
  { name: "Analítica", href: "/analytics", icon: TrendingUp },
  { name: "Proveedores", href: "/vendors", icon: Users },
  { name: "Reportes", href: "/reports", icon: FileText },
  { name: "Costos", href: "/costs", icon: DollarSign },
  { name: "Inventario", href: "/inventory", icon: Package },
  { name: "Calendario", href: "/calendar", icon: Calendar },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div className="flex h-screen w-20 flex-col items-center bg-sidebar py-6 shadow-lg">
      <div className="mb-8">
        <Image
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo%20reno%20chico-JiUAbggl98cnq5nqkMFv0IqZr683F5.jpg"
          alt="Reno FMS"
          width={48}
          height={48}
          className="rounded-lg"
        />
      </div>

      <nav className="flex flex-1 flex-col gap-2">
        {navigation.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group relative flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-200",
                isActive
                  ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-lg"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
              )}
              title={item.name}
            >
              <item.icon className="h-5 w-5" />
              <span className="absolute left-full ml-4 hidden whitespace-nowrap rounded-lg bg-sidebar-accent px-3 py-2 text-sm text-sidebar-accent-foreground shadow-lg group-hover:block">
                {item.name}
              </span>
            </Link>
          )
        })}
      </nav>
    </div>
  )
}
