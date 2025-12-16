import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="bg-slate-50 min-h-screen">

      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 text-center px-6 bg-gradient-to-b from-slate-100 to-slate-50">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 leading-tight">
          Automate Your RFP Responses with 
          <span className="text-blue-600"> AI</span>
        </h1>

        <p className="mt-5 text-lg md:text-xl text-slate-600 max-w-2xl mx-auto">
          Reduce response time by 95%, improve accuracy, and scale your bidding efficiency 
          with our AI-powered automation suite.
        </p>

        <button className="mt-8 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-lg rounded-xl shadow-lg transition-all">
          Get Started
        </button>
      </section>

      {/* Feature Section */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center text-slate-800 mb-12">
            Why Choose Us?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <div className="p-6 shadow-md rounded-xl bg-slate-100 hover:bg-slate-200 transition">
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                AI-Based Extraction
              </h3>
              <p className="text-slate-600">
                Extract line items, quantities, specs, and compliance data from RFPs in seconds.
              </p>
            </div>

            <div className="p-6 shadow-md rounded-xl bg-slate-100 hover:bg-slate-200 transition">
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Product Matching
              </h3>
              <p className="text-slate-600">
                Match RFP requirements with your product catalog accurately using smart AI ranking.
              </p>
            </div>

            <div className="p-6 shadow-md rounded-xl bg-slate-100 hover:bg-slate-200 transition">
              <h3 className="text-xl font-semibold mb-2 text-slate-900">
                Pricing Automation
              </h3>
              <p className="text-slate-600">
                Generate pricing sheets, margin analysis, and bid summaries instantly.
              </p>
            </div>

          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
