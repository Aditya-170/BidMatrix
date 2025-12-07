import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-gray-50 min-h-screen">

      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 text-center px-6">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
          Automate Your RFP Responses with <span className="text-blue-600">AI</span>
        </h1>

        <p className="mt-5 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          Reduce response time by 95%, accelerate bidding, and win more tenders with our AI-powered RFP automation suite.
        </p>

        <button className="mt-8 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg rounded-xl shadow-lg">
          Get Started
        </button>
      </section>

      {/* Feature Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-12">
            Why Choose Us?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <div className="p-6 shadow-md rounded-xl bg-gray-50">
              <h3 className="text-xl font-semibold mb-2">AI-Based Extraction</h3>
              <p className="text-gray-600">
                Instantly extract line items, quantities, specs, and compliance data from any RFP.
              </p>
            </div>

            <div className="p-6 shadow-md rounded-xl bg-gray-50">
              <h3 className="text-xl font-semibold mb-2">Product Matching</h3>
              <p className="text-gray-600">
                Automatically match RFP requirements to your product catalog with accuracy.
              </p>
            </div>

            <div className="p-6 shadow-md rounded-xl bg-gray-50">
              <h3 className="text-xl font-semibold mb-2">Pricing Automation</h3>
              <p className="text-gray-600">
                Auto-generate pricing sheets & margin analysis in seconds.
              </p>
            </div>

          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
