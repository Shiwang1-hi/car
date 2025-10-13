import React from 'react'
import { carPageStyles } from '../assets/dummyStyles'
import carsData from '../assets/carsData'
import { FaArrowRight, FaGasPump, FaShieldAlt, FaTachometerAlt, FaUserFriends } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'

// ✅ Extracted CarCard component
const CarCard = ({ car, navigate }) => {
  return (
    <div className={`${carPageStyles.carCard} flex flex-col`}>
      <div className={carPageStyles.glowEffect} />

      {/* Image */}
      <div className={carPageStyles.imageContainer}>
        <div className="absolute inset-0 z-10" />
        <img src={car.image} alt={car.name} className={carPageStyles.carImage} />
        <div className={carPageStyles.priceBadge}>
          {new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0,
          }).format(car.price)}/day
        </div>
      </div>

      {/* Content */}
      <div className={`${carPageStyles.cardContent} flex flex-col flex-grow`}>
        <div className={carPageStyles.headerRow}>
          <h3 className={carPageStyles.carName}>{car.name}</h3>
          <p className={carPageStyles.carType}>{car.type}</p>
        </div>

        {/* Specs */}
        <div className={`${carPageStyles.specsGrid} flex-grow`}>
          <div className={carPageStyles.specItem}>
            <div className={carPageStyles.specIconContainer}>
              <FaUserFriends className="text-sky-400" />
            </div>
            <span>{car.seats}</span>
          </div>

          <div className={carPageStyles.specItem}>
            <div className={carPageStyles.specIconContainer}>
              <FaGasPump className="text-amber-400" />
            </div>
            <span>{car.fuel}</span>
          </div>

          <div className={carPageStyles.specItem}>
            <div className={carPageStyles.specIconContainer}>
              <FaTachometerAlt className="text-emerald-400" />
            </div>
            <span>{car.mileage}</span>
          </div>

          <div className={carPageStyles.specItem}>
            <div className={carPageStyles.specIconContainer}>
              <FaShieldAlt className="text-sky-400" />
            </div>
            <span>Premium</span>
          </div>
        </div>

        {/* Button */}
        <button
          onClick={() => navigate(`/cars/${car.id}`, { state: { car } })}
          className={`${carPageStyles.bookButton} flex items-center justify-center gap-2 mt-auto`}
          aria-label={`Book ${car.name}`}
        >
          <span className={carPageStyles.buttonText}>Book Now</span>
          <FaArrowRight className={carPageStyles.buttonIcon} />
        </button>
      </div>
    </div>
  )
}

const Cars = () => {
  const navigate = useNavigate()

  return (
    <div className={carPageStyles.pageContainer}>
      {/* MAIN CONTENT */}
      <div className={carPageStyles.contentContainer}>
        {/* Header */}
        <div className={carPageStyles.headerContainer}>
          <h1 className={carPageStyles.title}>Premium Car Collection</h1>
          <p className={carPageStyles.subtitle}>
            Discover our exclusive fleet of luxury vehicles. Each car is meticulously maintained and ready for your journey.
          </p>
        </div>

        {/* Cars Grid */}
        <div className={carPageStyles.gridContainer}>
          {carsData.map((car) => (
            <CarCard key={car.id} car={car} navigate={navigate} />
          ))}
        </div>

        {/* Decorations */}
        <div className={carPageStyles.decor1}></div>
        <div className={carPageStyles.decor2}></div>
      </div>
    </div>
  )
}

export default Cars