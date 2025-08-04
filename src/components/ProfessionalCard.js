import React from 'react';

const ProfessionalCard = ({ professional }) => {
  const renderStars = (rating) => {
    return '★★★★★';
  };

  return (
    <div className="professional-card">
      <div className="professional-image">
        <img src={professional.image} alt={professional.name} />
      </div>
      
      <div className="professional-content">
        <div className="professional-details">
          <div className="professional-header">
            <div className="status-icon"><img src="./images/check-icon-green.svg" alt="Status Icon" /></div>
            <h3 className="professional-name">{professional.name}</h3>
          </div>
          
          <div className="distance">{professional.distance}</div>
          
          {professional.multipleLocations && (
            <div className="multiple-locations">Multiple Locations</div>
          )}
          
          <div className="services">
            {professional.services.map((service, index) => (
              <span key={index} className="service-tag">{service}</span>
            ))}
          </div>
          
          <p className="description">{professional.description}</p>
          
          <div className="card-footer">
            <a href="#" className="view-profile">View Profile →</a>
            <button className="quick-respond">Quick to respond</button>
          </div>
        </div>
        
        <div className="request-reply-section">
          <div className="checkmark">✓</div>
          <button className="request-reply-btn">Request reply</button>
        </div>
      </div>
      
      <div className="rating-section">
        <span className="stars">{renderStars(professional.rating)}</span>
        <span className="rating-number">{professional.rating}</span>
      </div>
    </div>
  );
};

export default ProfessionalCard;
