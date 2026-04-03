import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#022C22] to-[#064E3B] flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-8 text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#064E3B] to-[#022C22] rounded-xl flex items-center justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-8 h-8 text-[#F59E0B]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-[#022C22] mb-2">
          Intelligent Resort Hub
        </h1>
        <p className="text-gray-500 mb-8">
          Pure HTML/CSS/JS Version for Django Integration
        </p>

        <div className="space-y-3">
          <Link
            href="/login.html"
            className="block w-full py-3 px-6 bg-gradient-to-r from-[#F59E0B] to-[#D97706] text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            Open Login Page
          </Link>

          <div className="pt-4 border-t border-gray-200">
            <p className="text-xs text-gray-400 mb-3 uppercase tracking-wider">
              Direct Access
            </p>
            <div className="grid grid-cols-3 gap-2">
              <Link
                href="/guest-hub.html"
                className="py-2 px-3 bg-[#064E3B] text-white text-sm font-medium rounded-lg hover:bg-[#065F46] transition-colors"
              >
                Guest Hub
              </Link>
              <Link
                href="/manager-dashboard.html"
                className="py-2 px-3 bg-[#064E3B] text-white text-sm font-medium rounded-lg hover:bg-[#065F46] transition-colors"
              >
                Manager
              </Link>
              <Link
                href="/employee-dashboard.html"
                className="py-2 px-3 bg-[#064E3B] text-white text-sm font-medium rounded-lg hover:bg-[#065F46] transition-colors"
              >
                Employee
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-400 mb-2">Static Files Location:</p>
          <code className="text-xs bg-gray-100 px-3 py-1.5 rounded text-gray-600 block">
            /public/static/css/resort-hub.css
          </code>
          <code className="text-xs bg-gray-100 px-3 py-1.5 rounded text-gray-600 block mt-1">
            /public/static/js/resort-hub.js
          </code>
        </div>
      </div>
    </div>
  );
}
