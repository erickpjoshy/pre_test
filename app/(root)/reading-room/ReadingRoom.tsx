"use client";
import { useState, useEffect } from "react";
import BreadCrumb from "@/components/shared/BreadCrumb";
import ReadingRoomSeats from "@/components/shared/ReadingRoomSeats";
import { GoChevronLeft, GoChevronRight } from "react-icons/go";
import { useAllReadingRooms, useReadingRoom } from "@/services/api";
import ReadingRoomGallery from "./ReadingRoomGallery";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "sonner";

// Types
interface SelectedSeat {
  id: number;
  name: string;
}

export default function ReadingRoom() {
  const [currentRoomIndex, setCurrentRoomIndex] = useState(0);
  const [selectedSeats, setSelectedSeats] = useState<SelectedSeat[]>([]);

  // Fetch all rooms
  const {
    data: rooms = [],
    isLoading: isLoadingRooms,
    error: roomsError,
  } = useAllReadingRooms();

  // Fetch current room's seats
  const currentRoom = rooms[currentRoomIndex];
  const {
    data: seatData = [],
    isLoading: isLoadingSeats,
    error: seatsError,
  } = useReadingRoom(currentRoom?.room_id ?? 0);

  // Reset selected seats when changing rooms
  useEffect(() => {
    setSelectedSeats([]);
  }, [currentRoomIndex]);

  // Handle seat selection
  const handleSeatSelect = (seat: { id: number; name: string }) => {
    setSelectedSeats((prev) => {
      const isSeatSelected = prev.some((s) => s.id === seat.id);
      if (isSeatSelected) {
        return prev.filter((s) => s.id !== seat.id);
      }
      return [...prev, { id: seat.id, name: seat.name }];
    });
  };

  // Handle navigation
  const handlePrev = () => {
    if (currentRoomIndex > 0) {
      setCurrentRoomIndex((prevIndex) => prevIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentRoomIndex < rooms.length - 1) {
      setCurrentRoomIndex((prevIndex) => prevIndex + 1);
    }
  };

  const handleContinue = () => {
    if (selectedSeats.length === 0) {
      toast.error("Please select at least one seat to continue");
      return;
    }

    try {
      const whatsappNumber = currentRoom?.whatsapp_number; // Replace with your WhatsApp number
      const seatNames = selectedSeats.map((seat) => seat.name).join(", ");
      const roomName = currentRoom?.room_name || "";

      const message = `I would like to reserve the following seats in the ${roomName}:\n${seatNames}`;
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

      // Declare a variable to hold the window reference
      let newWindow: Window | null;

      // Assign the window reference
      newWindow = window.open(whatsappUrl, "_blank");

      // Check if window is not null before calling focus()
      if (newWindow) {
        newWindow.focus();
      }
    } catch (error) {
      console.error("Error opening WhatsApp:", error);
      alert("Failed to open WhatsApp. Please try again.");
    }
  };

  // Format gallery images for the current room
  const currentRoomGallery = currentRoom?.gallery
    ? currentRoom.gallery.map((imageUrl: string, index: number) => ({
        id: index + 1,
        image: imageUrl,
        alt: `${currentRoom.room_name} - Image ${index + 1}`,
      }))
    : [];

  if (isLoadingRooms || isLoadingSeats) {
    return (
      <div className="container mx-auto">
        <div className="w-full">
          <Skeleton className="h-9 w-64 mb-4" />
          <div className="flex space-x-2 mb-6">
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-4" />
            <Skeleton className="h-4 w-24" />
          </div>

          <div className="flex w-full items-center gap-4 md:gap-8 mt-6 md:mt-10">
            <Skeleton className="rounded-full w-8 md:w-10 h-8 md:h-10" />
            <Skeleton className="flex-1 h-10 rounded-xl" />
            <Skeleton className="rounded-full w-8 md:w-10 h-8 md:h-10" />
          </div>

          <div className="flex items-center justify-between md:justify-center md:space-x-28 mt-8">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="w-3 h-3 rounded-full" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>

          <div className="mt-8 md:mt-12 space-y-8">
            {[...Array(2)].map((_, sectionIndex) => (
              <div key={sectionIndex}>
                <Skeleton className="h-5 w-24 mb-3" />
                <Skeleton className="w-full h-px mb-4" />
                <div className="flex flex-wrap gap-4">
                  {[...Array(8)].map((_, seatIndex) => (
                    <Skeleton
                      key={seatIndex}
                      className="w-14 h-12 rounded-md"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center w-full mt-8">
            <div className="flex items-center justify-between w-full md:w-[25%]">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-4" />
            </div>
            <Skeleton className="h-4 w-full md:w-[25%] mt-4" />
            <Skeleton className="h-12 w-full md:w-[25%] mt-6 mb-6" />
          </div>

          <div className="space-y-4">
            <Skeleton className="h-6 w-48" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[...Array(4)].map((_, i) => (
                <Skeleton key={i} className="h-40 rounded-lg" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (roomsError || seatsError) {
    return (
      <div className="container mx-auto">
        <div className="w-full h-screen flex items-center justify-center">
          <p className="text-lg text-red-600">Error loading room data</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      <div className="w-full">
        <p className="text-4xl font-medium mb-4">Reading Room</p>
        <BreadCrumb
          path={[
            { name: "Home", path: "/" },
            { name: "Reading Room", path: "/reading-room" },
          ]}
        />

        <div className="flex w-full items-center gap-4 md:gap-8 mt-6 md:mt-10">
          <button
            onClick={handlePrev}
            className={`flex-none border border-primary rounded-full w-8 md:w-10 h-8 md:h-10 flex items-center justify-center ${
              currentRoomIndex > 0
                ? "hover:shadow-lg"
                : "opacity-50 cursor-not-allowed"
            }`}
            disabled={currentRoomIndex === 0}
          >
            <GoChevronLeft className="h-6 w-6 text-primary" />
          </button>

          <div className="flex-1 border border-primary rounded-xl p-2 text-center text-primary font-semibold">
            {currentRoom?.room_name}
          </div>

          <button
            onClick={handleNext}
            className={`flex-none border border-primary rounded-full w-8 md:w-10 h-8 md:h-10 flex items-center justify-center ${
              currentRoomIndex < rooms.length - 1
                ? "hover:shadow-lg"
                : "opacity-50 cursor-not-allowed"
            }`}
            disabled={currentRoomIndex === rooms.length - 1}
          >
            <GoChevronRight className="h-6 w-6 text-primary" />
          </button>
        </div>

        <div className="flex items-center justify-between md:justify-center md:space-x-28 mt-8">
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <p className="text-sm text-green-500 font-semibold">Available</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 bg-red-600 rounded-full"></div>
            <p className="text-sm text-red-600 font-semibold">Reserved</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 bg-primary rounded-full"></div>
            <p className="text-sm text-primary font-semibold">Selected</p>
          </div>
        </div>

        {seatData && seatData.length > 0 ? (
          <div className="min-h-[30vh]">
            <ReadingRoomSeats
              sections={seatData}
              onSeatSelect={(seat) =>
                handleSeatSelect({ id: seat.seat_id, name: seat.seat_name })
              }
              selectedSeats={selectedSeats.map((seat) => seat.id)}
            />
          </div>
        ) : (
          <div className="flex items-center justify-center text-center mt-8 md:mt-12 min-h-[30vh]">
            No Seats Available
          </div>
        )}

        <div className="flex flex-col items-center w-full">
          <div className="flex items-center justify-between w-full md:w-[25%]">
            <p>
              Selected seats <span className="ml-6">:</span>
            </p>
            <p>{selectedSeats.length}</p>
          </div>
          <div className="flex items-center justify-between w-full md:w-[25%] mt-4">
            <p>
              {selectedSeats.length > 0 &&
                selectedSeats.map((seat) => seat.name).join(", ")}
            </p>
          </div>
          <button
            onClick={handleContinue}
            className={`bg-primary text-white text-center py-3 px-20 rounded-xl text-sm font-semibold mb-6 mt-6 w-full md:w-[25%] ${
              selectedSeats.length === 0 ? "opacity-50" : ""
            }`}
            // disabled={selectedSeats.length === 0}
          >
            Continue
          </button>
        </div>

        {/* Pass the current room's gallery images to the ReadingRoomGallery component */}
        <ReadingRoomGallery
          images={currentRoomGallery}
          roomDesc={currentRoom?.room_desc || ""}
        />
      </div>
    </div>
  );
}
