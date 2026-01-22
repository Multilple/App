import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import Link from "next/link"

export default async function DashboardPage() {
  const session = await auth()

  // Get statistics
  const [totalLeads, activeLeads, totalVehicles, saleReadyVehicles, soldVehicles] = await Promise.all([
    prisma.lead.count(),
    prisma.lead.count({
      where: {
        status: {
          in: ["NEW", "CONTACTED", "NEGOTIATING", "DEAL_MADE"]
        }
      }
    }),
    prisma.vehicle.count(),
    prisma.vehicle.count({
      where: {
        status: "SALE_READY"
      }
    }),
    prisma.vehicle.count({
      where: {
        status: "SOLD"
      }
    }),
  ])

  // Get recent leads
  const recentLeads = await prisma.lead.findMany({
    take: 5,
    orderBy: {
      createdAt: "desc"
    },
    include: {
      createdBy: {
        select: {
          name: true,
          email: true
        }
      }
    }
  })

  // Get recent vehicles
  const recentVehicles = await prisma.vehicle.findMany({
    take: 5,
    orderBy: {
      createdAt: "desc"
    },
    include: {
      createdBy: {
        select: {
          name: true,
          email: true
        }
      }
    }
  })

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, {session?.user?.name || session?.user?.email}</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Active Leads</p>
              <p className="text-3xl font-bold text-gray-900">{activeLeads}</p>
              <p className="text-xs text-gray-500 mt-1">of {totalLeads} total</p>
            </div>
            <div className="text-4xl">📊</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Total Inventory</p>
              <p className="text-3xl font-bold text-gray-900">{totalVehicles}</p>
              <p className="text-xs text-gray-500 mt-1">vehicles tracked</p>
            </div>
            <div className="text-4xl">🚗</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Sale Ready</p>
              <p className="text-3xl font-bold text-gray-900">{saleReadyVehicles}</p>
              <p className="text-xs text-gray-500 mt-1">ready to sell</p>
            </div>
            <div className="text-4xl">✅</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">Sold</p>
              <p className="text-3xl font-bold text-gray-900">{soldVehicles}</p>
              <p className="text-xs text-gray-500 mt-1">vehicles sold</p>
            </div>
            <div className="text-4xl">💰</div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Leads */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Leads</h2>
            <Link
              href="/dashboard/leads"
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              View all
            </Link>
          </div>
          <div className="p-6">
            {recentLeads.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No leads yet</p>
            ) : (
              <div className="space-y-4">
                {recentLeads.map((lead) => (
                  <div key={lead.id} className="flex items-start justify-between border-b border-gray-100 pb-3 last:border-0">
                    <div>
                      <p className="font-medium text-gray-900">
                        {lead.year} {lead.make} {lead.model}
                      </p>
                      <p className="text-sm text-gray-600">
                        {lead.source} • {lead.status}
                      </p>
                    </div>
                    <div className="text-right">
                      {lead.askingPrice && (
                        <p className="text-sm font-medium text-gray-900">
                          ${lead.askingPrice.toLocaleString()}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Recent Vehicles */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Recent Vehicles</h2>
            <Link
              href="/dashboard/vehicles"
              className="text-sm text-blue-600 hover:text-blue-700"
            >
              View all
            </Link>
          </div>
          <div className="p-6">
            {recentVehicles.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No vehicles yet</p>
            ) : (
              <div className="space-y-4">
                {recentVehicles.map((vehicle) => (
                  <div key={vehicle.id} className="flex items-start justify-between border-b border-gray-100 pb-3 last:border-0">
                    <div>
                      <p className="font-medium text-gray-900">
                        {vehicle.year} {vehicle.make} {vehicle.model}
                      </p>
                      <p className="text-sm text-gray-600">
                        VIN: {vehicle.vin} • {vehicle.status}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">
                        ${vehicle.purchasePrice.toLocaleString()}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
