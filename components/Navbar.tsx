"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { signOut } from "next-auth/react"

export default function Navbar() {
  const pathname = usePathname()

  const isActive = (path: string) => {
    return pathname === path ? "bg-blue-700" : "hover:bg-blue-700"
  }

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link href="/dashboard" className="text-xl font-bold">
              DMS
            </Link>
            <div className="flex space-x-4">
              <Link
                href="/dashboard"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive("/dashboard")}`}
              >
                Dashboard
              </Link>
              <Link
                href="/dashboard/leads"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive("/dashboard/leads")}`}
              >
                Leads
              </Link>
              <Link
                href="/dashboard/vehicles"
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive("/dashboard/vehicles")}`}
              >
                Inventory
              </Link>
            </div>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-800 rounded-md text-sm font-medium transition-colors"
          >
            Sign Out
          </button>
        </div>
      </div>
    </nav>
  )
}
