import Link from "next/link";

export default function ErrorPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 text-center px-6">
      <h1 className="text-3xl md:text-5xl font-bold text-red-600">
        Something went wrong!
      </h1>
      <p className="text-lg text-gray-600 mt-3">
        An unexpected error occurred. Please try again later.
      </p>
      <div className="flex gap-4 mt-6 flex-wrap justify-center">
        <Link
          href="/"
          className="px-6 py-3 bg-[#ff3831] text-white rounded-xl hover:bg-[##ff3831] transition"
        >
          Back to Home
        </Link>
        <button
          onClick={() => window.location.reload()}
          className="px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
        >
          Reload Page
        </button>
      </div>
    </div>
  );
}
