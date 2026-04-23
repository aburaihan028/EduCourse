import Image from "next/image";
import React from "react";

const StarRating = ({ rating = 0 }) => {
  const star = Array.from({ length: 5 }, (_, index) => {
    const starValue = index + 1;
    if (rating >= starValue) {
      return (
        <Image
          key={index}
          src="/stars/poly_star.svg"
          alt="poly-star"
          width={30}
          height={30}
        />
      );
    } else if (rating >= starValue - 0.5) {
      return (
        <Image
          key={index}
          src="/stars/star_half_color.svg"
          alt="half-star"
          width={30}
          height={30}
        />
      );
    } else {
      return (
        <Image
          key={index}
          src="/stars/blank_star.svg"
          alt="blank-star"
          width={30}
          height={30}
        />
      );
    }
  });

  return <>{star}</>;
};

export default StarRating;
