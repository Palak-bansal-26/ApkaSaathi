"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Baby, User } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [role, setRole] = useState<"parent" | "child" | null>(null)
  const router = useRouter()

  const handleLogin = () => {
    if (role === "parent") {
      router.push("/dashboard/parent")
    } else if (role === "child") {
      router.push("/dashboard/child")
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/40 p-4">
      <div className="absolute top-4 left-4">
        <Link href="/">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>
      </div>
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold">Welcome to HomePulse</h1>
          <p className="text-muted-foreground">Select your role to continue</p>
        </div>

        <div className="grid gap-4 grid-cols-2">
          <Card 
            className={`cursor-pointer transition-all hover:border-primary ${role === "parent" ? "border-primary ring-2 ring-primary ring-offset-2" : ""}`}
            onClick={() => setRole("parent")}
          >
            <CardContent className="flex flex-col items-center justify-center p-6 space-y-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <User className="h-8 w-8 text-primary" />
              </div>
              <div className="text-center">
                <h3 className="font-semibold">Parent</h3>
                <p className="text-xs text-muted-foreground">I am an elderly parent</p>
              </div>
            </CardContent>
          </Card>

          <Card 
            className={`cursor-pointer transition-all hover:border-primary ${role === "child" ? "border-primary ring-2 ring-primary ring-offset-2" : ""}`}
            onClick={() => setRole("child")}
          >
            <CardContent className="flex flex-col items-center justify-center p-6 space-y-4">
              <div className="p-3 bg-blue-500/10 rounded-full">
                <Baby className="h-8 w-8 text-blue-500" />
              </div>
              <div className="text-center">
                <h3 className="font-semibold">Child</h3>
                <p className="text-xs text-muted-foreground">I am a family member</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {role && (
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-300">
            <Button className="w-full" size="lg" onClick={handleLogin}>
              Sign in with Google as {role === "parent" ? "Parent" : "Child"}
            </Button>
            <p className="text-xs text-center text-muted-foreground">
              By continuing, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
