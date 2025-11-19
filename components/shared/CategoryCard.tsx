interface CategoryCardProps {
  Icon?: React.ReactNode;
  IconSmall?: React.ReactNode;
  title?: string;
  isSelected?: boolean;
  onClick?: () => void;
}

export default function CategoryCard({
  Icon,
  IconSmall,
  title,
  isSelected,
  onClick,
}: CategoryCardProps) {
  return (
    <div
      className={`group rounded-2xl md:h-28 md:w-28 h-24 w-full flex flex-col items-center justify-center gap-2 cursor-pointer p-2 ${
        isSelected
          ? 'bg-primary hover:bg-primary/90'
          : 'bg-white hover:bg-primary/80 hover:text-white'
      }`}
      style={{ boxShadow: '0 4px 25px 0 rgba(116, 116, 116, 0.08)' }}
      onClick={onClick}
    >
      <div
        className={`hidden sm:block
          ${isSelected ? 'text-white' : 'text-[#00B5AD] group-hover:text-white'}
        `}
      >
        {Icon}
      </div>
      <div
        className={`block sm:hidden
          ${isSelected ? 'text-white' : 'text-[#00B5AD] group-hover:text-white'}
        `}
      >
        {IconSmall}
      </div>
      <div
        className={`${
          isSelected ? 'text-white' : 'text-black group-hover:text-white'
        } text-xs  sm:text-sm text-center`}
      >
        {title}
      </div>
    </div>
  );
}
