import React from "react";
const Reviews = ({ reviews }) => {
  return (
      <div id="reviews" className="reviews-section">
  <h2>Reseñas de Álbumes</h2>
  {reviews.map((review, index) => (
    <div key={index} className="review">
      <h3>{review.titulo}</h3>
      <p>{review.reseña}</p>
    </div>
  ))}
</div>    
  );
};

export default Reviews;
