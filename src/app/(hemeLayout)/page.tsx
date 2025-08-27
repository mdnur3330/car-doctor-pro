import Hero from '@/Component/Hero';
import InfoBar from '@/Component/Info';
import PopulerProduct from '@/Component/PopularProduct';
import Team from '@/Component/Team';
import WhyWe from '@/Component/WyhWe';
import React from 'react';
import Services from './services/page';

const HomePage = async() => {
    
    return (
        <div className='space-y-3.5'>
           <Hero />
           <Services />
            <InfoBar />
           <PopulerProduct />
           <Team />
           <WhyWe />
        </div>
    );
};

export default HomePage;