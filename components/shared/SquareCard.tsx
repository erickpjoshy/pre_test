interface CategoryCardProps {
  Icon?: string;
  title?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export default function SquareCard({
  Icon,
  title,
  isSelected,
  onClick,
}: CategoryCardProps) {
  return (
    <div
      className={`group rounded-2xl h-[9.4rem] w-[9.4rem] flex flex-col items-center justify-center gap-4 cursor-pointer p-2 ${
        isSelected
          ? 'bg-primary hover:bg-primary/90'
          : 'bg-white hover:bg-primary/80 hover:text-white'
      }`}
      style={{ boxShadow: '0px 4px 25px 0px rgba(116, 116, 116, 0.10)' }}
      onClick={onClick}
    >
      <div
        className={
          isSelected ? 'text-white' : 'text-[#00B5AD] group-hover:text-white'
        }
      >
        <div className="h-12 w-12">
          <img
            src={Icon}
            alt={title}
            className="w-full h-full object-contain"
          />
        </div>
      </div>
      <div
        className={`${
          isSelected ? 'text-white' : 'text-black group-hover:text-white'
        } text-sm text-center`}
      >
        {title}
      </div>
    </div>
  );
}
