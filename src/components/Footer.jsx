export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">

        <div>
          <h2 className="text-xl font-bold text-white mb-3">YourBrand</h2>
          <p className="text-sm">
            AI-powered RFP automation platform for enterprises.
          </p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
          <ul className="flex flex-col gap-2 text-sm">
            <li>Home</li>
            <li>Features</li>
            <li>Pricing</li>
            <li>Contact</li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-white mb-3">Contact Us</h3>
          <p className="text-sm">support@yourbrand.com</p>
          <p className="text-sm">+91 9876543210</p>
        </div>

      </div>

      <div className="text-center text-gray-500 text-sm mt-6">
        © 2025 YourBrand. All rights reserved.
      </div>
    </footer>
  );
}
