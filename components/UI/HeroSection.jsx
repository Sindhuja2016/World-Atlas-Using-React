import React from 'react'
import {FaLongArrowAltRight} from 'react-icons/fa'

export const HeroSection = () => {
    return(
         <main className='hero-section'>
        <div className="container grid grid-two-cols">
            <div className='hero-content'>
                <h1 className='heading'>Explore the World,One country at a time.</h1>
                <p className='paragraph'>Discover the history, culture, and beauty of every nation. Sort, Search and filter through countries to find the details you need.</p>
                <button>Start Exploring <FaLongArrowAltRight /></button>
            </div>
            <div className='hero-image'>
                <img src="/public/images/world_is_beutiful-removebg-preview.png" alt='world is beutiful' className='banner-image' />
            </div>
        </div>

    </main>
    )
}