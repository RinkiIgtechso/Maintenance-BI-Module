import type { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"

interface MetricCardProps {
  title: string
  value: string | number
  icon?: LucideIcon
  variant?: "default" | "primary" | "secondary" | "success" | "warning"
  className?: string
}

export function MetricCard({ title, value, icon: Icon, variant = "primary", className }: MetricCardProps) {
  const variantStyles = {
    default: "bg-card text-card-foreground",
    primary: "bg-primary text-primary-foreground",
    secondary: "bg-secondary text-secondary-foreground",
    success: "bg-[oklch(0.62_0.15_145)] text-white",
    warning: "bg-[oklch(0.75_0.15_85)] text-white",
  }

  return (
    <Card className={cn("overflow-hidden shadow-lg", variantStyles[variant], className)}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1">
            <p className="text-sm font-medium opacity-90">{title}</p>
            <p className="mt-2 text-4xl font-bold">{value}</p>
          </div>
          {Icon && (
            <div className="rounded-xl bg-white/20 p-3">
              <Icon className="h-8 w-8" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
