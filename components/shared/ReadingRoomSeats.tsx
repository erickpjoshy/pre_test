import React, { useState } from "react";
import { toast } from "sonner";

interface Seat {
  seat_id: number;
  seat_name: string;
  seat_row: string;
  seat_number: number;
  available: boolean;
}

interface SeatSection {
  seat_price: number;
  seats: Seat[];
}

interface ReadingRoomSeatsProps {
  sections: SeatSection[];
  selectedSeats: number[];
  onSeatSelect: (seat: Seat) => void;
}

const ReadingRoomSeats: React.FC<ReadingRoomSeatsProps> = ({
  sections,
  selectedSeats,
  onSeatSelect,
}) => {
  const [touchStartTime, setTouchStartTime] = useState(0);
  const [activeSeat, setActiveSeat] = useState<number | null>(null);

  const handleInteraction = (seat: Seat, e: React.SyntheticEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!seat.available) {
      toast.error("Seat is already reserved.");
      return;
    }

    // Check if this is a quick tap (not a long press)
    if (e.type === 'touchend' && Date.now() - touchStartTime > 300) {
      return; // Ignore long presses
    }

    onSeatSelect(seat);
  };

  const handleTouchStart = (seatId: number) => {
    setTouchStartTime(Date.now());
    setActiveSeat(seatId);
  };

  const handleTouchEnd = (seat: Seat, e: React.TouchEvent) => {
    // Only handle if the touch ended on the same element
    if (activeSeat === seat.seat_id) {
      handleInteraction(seat, e);
    }
    setActiveSeat(null);
  };

  const renderSection = (section: SeatSection, sectionIndex: number) => {
    const { seat_price, seats } = section;

    return (
      <div key={`section-${sectionIndex}`} className="mb-12">
        <p className="text-gray-600 mb-3">Rs. {seat_price}</p>
        <div className="border-b border-gray-200 mb-4" />
        <div className="flex flex-wrap gap-4">
          {seats.map((seat) => {
            const getSeatClassName = (): string => {
              const baseClasses =
                "w-14 h-12 flex items-center justify-center border-2 rounded-md cursor-pointer transition-colors select-none active:scale-95";

              if (!seat.available) {
                return `${baseClasses} text-white bg-red-600 border-red-600 cursor-not-allowed`;
              }

              if (selectedSeats.includes(seat.seat_id)) {
                return `${baseClasses} text-white bg-primary border-primary`;
              }

              return `${baseClasses} text-green-500 border-green-500 hover:bg-primary hover:text-white`;
            };

            return (
              <div
                key={seat.seat_id}
                className={getSeatClassName()}
                onClick={(e) => handleInteraction(seat, e)}
                onTouchStart={() => handleTouchStart(seat.seat_id)}
                onTouchEnd={(e) => handleTouchEnd(seat, e)}
                role="button"
                tabIndex={0}
                aria-label={`Seat ${seat.seat_name} ${
                  selectedSeats.includes(seat.seat_id) ? "selected" : ""
                }`}
                onKeyDown={(e) => {
                  if ((e.key === "Enter" || e.key === " ") && seat.available) {
                    handleInteraction(seat, e);
                  }
                }}
                style={{
                  WebkitTapHighlightColor: "transparent",
                  touchAction: "manipulation",
                }}
              >
                <span className="text-sm">{seat.seat_name}</span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="mt-8 md:mt-12">
      {sections.map((section, index) => renderSection(section, index))}
    </div>
  );
};

export default ReadingRoomSeats;