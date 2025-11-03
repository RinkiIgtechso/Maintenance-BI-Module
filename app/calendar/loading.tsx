import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
  return (
    <div className="flex h-screen bg-background">
      <div className="w-20 bg-sidebar" />
      <div className="flex flex-1 flex-col">
        <div className="h-16 border-b" />
        <div className="flex-1 p-6">
          <Skeleton className="mb-6 h-10 w-64" />
          <div className="mb-6 grid gap-4 md:grid-cols-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-32" />
            ))}
          </div>
          <Skeleton className="h-96" />
        </div>
      </div>
    </div>
  )
}
