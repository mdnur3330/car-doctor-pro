
import Image from "next/image";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 text-center px-6">
      <Image
        src="/assets/images/404/Frame (1).png" 
        alt="Not Found"
        width={400}
        height={400}
        className="mb-6"
      />
      <h1 className="text-4xl md:text-6xl font-extrabold text-[#0F3C3C]">
        404
      </h1>
      <p className="text-lg md:text-xl text-gray-600 mt-3">
        Oops! The page you are looking for doesn’t exist.
      </p>
      <Link
        href="/"
        className="mt-6 px-6 py-3 bg-[#ff3831] text-white rounded-xl hover:bg-[#ff3831b5] transition"
      >
        Back to Home
      </Link>
    </div>
  );
}
