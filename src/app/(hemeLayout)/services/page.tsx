import { getAllServises } from '@/Servise';
import { Service } from '@/Type/type';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { FaArrowCircleRight } from 'react-icons/fa';

const Services = async () => {
    const servise = await getAllServises()
    return (
        <div>
          <div className="text-center space-y-4 my-10 px-4">
          <h5 className="text-[#ff3811] font-semibold text-lg">Service</h5>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-semibold">
            Our Service Area
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm sm:text-base">
            the majority have suffered alteration in some form, by injected humour, or randomised words which do not look even slightly believable. 
          </p>
        </div>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center'>
            {servise.map((item:Service) => <div key={item._id} className='mt-3'>
                <Image src={item?.img} width={314} height={208} alt={item.title} className='mx-auto'/>
                <h3 className='text-center font-medium text-xl my-2'>{item.title}</h3>
                <div className='text-[#ff3811] flex justify-center gap-7 items-center'>
                    <p className='font-bold'>{item.price}</p>
                    <Link href={`/services/${item._id}`}><FaArrowCircleRight /> </Link>
                </div>
            </div>)}
        </div>
        </div>
    );
};

export default Services;