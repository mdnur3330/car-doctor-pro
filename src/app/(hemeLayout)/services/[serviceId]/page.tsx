import Image from "next/image";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { Params, Service } from "@/Type/type";


const SingleService = async ({ params}: { params: Params }) =>
 {
  console.log(params.serviceId,"servise id");

  const links = [
    { title: "Battery Charge" },
    { title: "Full Car Repair" },
    { title: "Engine Oil Change" },
    { title: "Automatic Services" },
    { title: "Engine Repair" },
  ];

 let found: Service;
try {
  const res = await fetch(`${process.env.BACK_END_URL}/services/${params.serviceId}`,{
    cache: "no-cache" 
  });
  if (!res.ok) throw new Error("Failed to fetch service");
  found = await res.json();
} catch (error) {
  console.error(error);
  return <div className="text-red-500">Service not found!</div>;
}

 
  return (
    <div>
        {/* Banner Area */}
        <div className="relative">
          <Image
            src="/assets/images/banner/2.jpg"
            width={1140}
            height={400}
            alt={found.title || "Service Banner"}
            className="w-full  object-cover rounded-lg"
          />
          <div className="absolute top-0 w-full h-full bg-gradient-to-r from-[#151515] to-[rgba(21,21,21,0)] z-10 rounded-lg flex items-center pl-20">
            <h4 className="text-3xl text-white">Service Details</h4>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex mt-25 gap-4 justify-between">
          {/* Left Side */}
          <div className="w-8/10 rounded">
            <Image
              src={found.img}
              width={752}
              height={400}
              alt={found.title}
              className="w-full object-cover"
            />
            <h3 className="mt-10 text-2xl font-bold text-gray-700">
              {found.title}
            </h3>
            <p className="mt-5 text-gray-500">{found.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-10">
              {found.facility.map((feature) => (
                <div
                  key={feature.name}
                  className="bg-gray-100 px-9 py-10 space-y-4 border-t-2 border-[#ff3811] rounded-md"
                >
                  <h3 className="text-gray-800 text-xl font-bold">
                    {feature.name}
                  </h3>
                  <p className="text-gray-600">{feature.details}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side */}
          <div className="w-2/10">
            <div className="bg-gray-200 py-4 px-6 mb-6">
              <h2 className="font-bold text-lg mb-3">Services</h2>
              <div>
                {links.map((link) => (
                  <Link
                    key={link.title}
                    href="/"
                    className="bg-white flex justify-between mt-3 items-center py-2 px-3 rounded"
                  >
                    {link.title}
                    <FaArrowRight size={20} className="text-[#ff3811]" />
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <Image
                src="/assets/images/404/Group 38695.png"
                width={300}
                height={340}
                alt="Decoration"
              />
            </div>
          </div>
        </div>
  
    </div>
  );
};

export default SingleService;
