import { MdOutlineStarPurple500 } from 'react-icons/md';

interface StarRatingProps {
  value: number;
  onClick?: () => void;
}

const StarRating: React.FC<StarRatingProps> = ({ value, onClick }) => {
  return (
    <div className="flex gap-1" onClick={onClick}>
      {[...Array(5)].map((_, index) => {
        const ratingValue = index + 1;
        return (
          <MdOutlineStarPurple500
            key={index}
            className="cursor-pointer"
            color={ratingValue <= value ? '#FFD738' : '#0000004d'}
            size={16}
          />
        );
      })}
    </div>
  );
};

export default StarRating;
