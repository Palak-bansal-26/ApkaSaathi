"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Phone, AlertTriangle, User, Plus } from "lucide-react"
import { useState } from "react"

export default function ParentDashboard() {
  const [isSOSActive, setIsSOSActive] = useState(false)
  const [contacts] = useState([
    { id: 1, name: "Son (Rahul)", phone: "+91 98765 43210", relation: "Child" },
    { id: 2, name: "Dr. Smith", phone: "+91 11223 34455", relation: "Doctor" },
  ])

  const handleSOS = () => {
    setIsSOSActive(true)
    // Simulate calling/alerting
    setTimeout(() => {
      alert("Emergency contacts have been notified!")
      setIsSOSActive(false)
    }, 2000)
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b p-4">
        <div className="container flex items-center justify-between">
          <h1 className="text-xl font-bold">HomePulse Parent Dashboard</h1>
          <Button variant="ghost" size="sm">
            <User className="mr-2 h-4 w-4" />
            Profile
          </Button>
        </div>
      </header>
      <main className="flex-1 container py-8 px-4 md:px-6 space-y-8">
        <section className="flex flex-col items-center justify-center space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold">Emergency SOS</h2>
            <p className="text-muted-foreground">
              Tap the button below to immediately alert your emergency contacts.
            </p>
          </div>
          <button
            onClick={handleSOS}
            className={`
              relative flex items-center justify-center w-64 h-64 rounded-full 
              border-8 border-red-100 bg-red-500 shadow-xl transition-transform active:scale-95
              ${isSOSActive ? "animate-pulse" : "hover:bg-red-600"}
            `}
          >
            <div className="flex flex-col items-center text-white">
              <AlertTriangle className="h-20 w-20 mb-2" />
              <span className="text-3xl font-bold">SOS</span>
              <span className="text-sm opacity-90">Tap for Help</span>
            </div>
          </button>
          {isSOSActive && (
            <p className="text-red-500 font-semibold animate-bounce">
              Sending Alerts...
            </p>
          )}
        </section>

        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Emergency Contacts</h2>
            <Button size="sm" variant="outline">
              <Plus className="h-4 w-4 mr-2" />
              Add Contact
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {contacts.map((contact) => (
              <Card key={contact.id}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">{contact.name}</CardTitle>
                  <CardDescription>{contact.relation}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{contact.phone}</span>
                    <Button size="icon" variant="secondary">
                      <Phone className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
