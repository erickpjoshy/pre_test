import { useEffect, useState, useRef, useMemo, useCallback } from "react";
import { IoMdTime } from "react-icons/io";
import { useQuizStore, startQuizTimer, stopQuizTimer } from "@/stores/useQuizStore";

interface QuizTimerProps {
  averageTime?: string; // Optional prop format: "00:30:00"
  onSubmitAll: () => void; // Callback to submit all quiz data
}

export function CaQuizTimer({ averageTime, onSubmitAll }: QuizTimerProps) {
  const { timeRemaining, setTotalTime } = useQuizStore();
  const [message, setMessage] = useState("All the best!");
  const [bgColor, setBgColor] = useState("bg-green-100");
  const [textColor, setTextColor] = useState("text-green-600");
  const hasSubmitted = useRef(false);

  const parseTimeToSeconds = useCallback((timeStr: string | undefined): number => {
    if (!timeStr) return 30 * 60; // Default to 30 minutes if no time provided
    const [hours, minutes, seconds] = timeStr.split(":").map(Number);
    return (hours * 3600) + (minutes * 60) + seconds;
  }, []);

  const totalSeconds = useMemo(() => parseTimeToSeconds(averageTime), [averageTime, parseTimeToSeconds]);

  // Initialize timer and set total time - only run once on mount
  useEffect(() => {
    setTotalTime(totalSeconds);
    startQuizTimer();
    
    return () => {
      stopQuizTimer();
    };
  }, [setTotalTime, totalSeconds]);

  // Update message and colors based on time remaining
  useEffect(() => {
    const remainingMinutes = Math.ceil(timeRemaining / 60);

    if (timeRemaining <= 0 && !hasSubmitted.current) {
      setMessage("Time's up!");
      setBgColor("bg-red-100");
      setTextColor("text-red-600");
      hasSubmitted.current = true;
      onSubmitAll(); // Submit all quiz data when time runs out
    } else if (timeRemaining <= 0) {
      setMessage("Time's up!");
      setBgColor("bg-red-100");
      setTextColor("text-red-600");
    } else if (remainingMinutes <= 1) {
      setMessage("Last Minute. Hurry Up!");
      setBgColor("bg-red-100");
      setTextColor("text-red-600");
    } else if (totalSeconds <= 10 * 60) {
      setMessage(`${remainingMinutes} mins left. Hurry Up!`);
      setBgColor("bg-orange-100");
      setTextColor("text-orange-600");
    } else if (remainingMinutes <= 10) {
      setMessage("10 mins left. Hurry Up!");
      setBgColor("bg-orange-100");
      setTextColor("text-orange-600");
    } else if (timeRemaining <= totalSeconds / 2) {
      setMessage("Half time passed!");
      setBgColor("bg-yellow-100");
      setTextColor("text-yellow-600");
    } else {
      setMessage("All the best!");
      setBgColor("bg-green-100");
      setTextColor("text-green-600");
    }
  }, [timeRemaining, totalSeconds, onSubmitAll]);

  const formatTime = useCallback((seconds: number): string => {
    if (seconds < 0) seconds = 0; // Prevent negative time display
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }, []);

  return (
    <div className={`flex justify-between items-center p-4 rounded-lg ${bgColor}`}>
      <div className={`flex items-center ${textColor}`}>
        <IoMdTime className="h-6 w-6 mr-1" />
        <p className="text-lg font-semibold">{formatTime(timeRemaining)}</p>
      </div>
      <p className={`text-lg font-semibold ${textColor}`}>{message}</p>
    </div>
  );
}