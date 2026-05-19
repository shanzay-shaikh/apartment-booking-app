import React from 'react';
import ApartmentCard from './ApartmentsCard';
import './Apartments.css';

const Apartments = () => {
  const listings = [
    {
      id: 1,
      title: 'Modern City Apartment',
      price: '$1,200/mo',
      location: 'New York, NY',
      image:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 2,
      title: 'Cozy Studio Flat',
      price: '$850/mo',
      location: 'Austin, TX',
      image:
        'https://images.unsplash.com/photo-1572120360610-d971b9d7767c?auto=format&fit=crop&w=800&q=80',
    },
    {
      id: 3,
      title: 'Luxury Penthouse',
      price: '$3,000/mo',
      location: 'Los Angeles, CA',
      image:
        'https://images.unsplash.com/photo-1600585152934-26ed3b1f5a4f?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <section>
      <h3>Available Apartments</h3>
      <div className="apartments-grid">
        {listings.map((apt) => (
          <ApartmentCard key={apt.id} {...apt} />
        ))}
      </div>
    </section>
  );
};

export default Apartments;
