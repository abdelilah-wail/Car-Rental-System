import React, { useState } from 'react'
import { assets, cityList } from '../assets/assets'
import { useAppContext } from '../context/AppContext';

const Hero = () => {
    const [pickupLocation, setPickupLocation] = useState('');
    const {pickupDate,setPickupDate,returnDate,setReturnDate,navigate}=useAppContext();
    const handleSearch= (e)=>{
        e.preventDefault();
        navigate('/cars?pickupLocation='+pickupLocation+'&pickupDate='+pickupDate+'&returnDate='+returnDate);
    }
    return (
        <div className='h-screen flex flex-col items-center justify-center
        gap-14 bg-light text-center'>
            <h1 className='text-4xl md:text-5xl font-semibold '>Luxury Cars for Rent </h1>
            <form onSubmit={handleSearch} className="flex flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-lg       md:rounded-full w-full max-w-80 md:max-w-200 bg-white shadow-[0px_8px_20px_rgba (0,0,0,0.1)] md:shadow-none">
                <div className="flex flex-col md:flex-row items-start md:items-center gap-10 min-md:ml-8">
                    <div className="flex flex-col items-start gap-2">
                        <select required className="outline-none" value={pickupLocation}
                        onChange={(e)=> setPickupLocation(e.target.value)}>
                            <option value="" >Pickup Location</option>
                            {cityList.map((city)=>(
                                <option value={city} key={city}>{city}</option>
                            ))}
                        </select>
                        <p className="px-1 text-sm text-gray-500">
                            {pickupLocation ? pickupLocation : 'Please select location'}
                        </p>
                    </div>
                    <div className="flex flex-col items-start gap-2">
                        <label htmlFor='pickup-date'>Pick-up Date</label>
                        <input value={pickupDate} onChange={(e)=>setPickupDate(e.target.value)} type="date" id='pickup-date' min={new Date().toISOString().split('T')[0]} className="text-sm text-gray-500" required/>
                    </div>
                    <div className="flex flex-col items-start gap-2">
                        <label htmlFor='return-date'>Return Date</label>
                        <input value={returnDate} onChange={(e)=>setReturnDate(e.target.value)}
                        type="date" id='return-date' className="text-sm text-gray-500" required/>
                    </div>
                </div>
                    <button className="text-white bg-blue-700 hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 font-medium rounded-full text-sm px-8 py-4 text-center me-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 cursor-pointer transition-all flex gap-3 mr-8 max-sm:ml-[25%] max-sm:mt-[50px]" >
                        <img src={assets.search_icon} alt="Search-icon" className="brightness-300"/>
                        Search
                    </button>
            </form>
            <img src={assets.main_car} alt="hero-image" className="max-h-74" />
        </div>
    )
}

export default Hero
