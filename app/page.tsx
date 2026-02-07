export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Dealership Management System
          </h1>
          <p className="text-xl text-gray-700 mb-8">
            Streamline your used car dealership operations from acquisition to sale
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-3xl mb-3">🚗</div>
              <h3 className="text-lg font-semibold mb-2">Vehicle Management</h3>
              <p className="text-gray-600">Track inventory from acquisition to sale</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-3xl mb-3">📊</div>
              <h3 className="text-lg font-semibold mb-2">Lead Tracking</h3>
              <p className="text-gray-600">Manage opportunities from all sources</p>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="text-3xl mb-3">💰</div>
              <h3 className="text-lg font-semibold mb-2">Profit Analytics</h3>
              <p className="text-gray-600">Real-time cost and margin tracking</p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-semibold mb-4">Key Features</h2>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Multi-source lead tracking (Auctions, Facebook Marketplace, Craigslist, OfferUp, Trade-ins)
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Complete vehicle lifecycle management
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Automated profit calculations with cost tracking
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Status workflow automation (Sourcing → Inspection → Sale-Ready → Sold)
              </li>
              <li className="flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                Built for LA County dealerships, scalable nationwide
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
