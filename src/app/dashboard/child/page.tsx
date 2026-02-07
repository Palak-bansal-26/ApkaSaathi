import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ChildDashboard() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4 text-center space-y-4">
      <h1 className="text-3xl font-bold">Child Dashboard</h1>
      <p className="text-muted-foreground">
        This feature is coming soon.
      </p>
      <Link href="/">
        <Button>Back to Home</Button>
      </Link>
    </div>
  )
}
