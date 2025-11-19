import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Student {
  id: string;
  imageUrl: string;
  altText: string;
  fallbackText: string;
}

interface StudentsCountRoundedRectangleProps {
  students: Student[];
  studentCount: string;
}

export default function StudentsCountRoundedRectangle({
  students,
  studentCount,
}: StudentsCountRoundedRectangleProps) {
  return (
    <div className="flex flex-col w-fit items-start bg-white rounded-xl p-2 md:p-3 shadow-lg">
      <span className="text-xs md:text-base text-teal_blue font-semibold">
        {studentCount}+ Students Enrolled
      </span>
      <div className="flex -space-x-3 mr-2">
        {students.map((student) => (
          <Avatar key={student.id} className="h-6 md:h-8 w-6 md:w-8 border-2 border-white">
            <AvatarImage src={student.imageUrl} alt={student.altText} />
            <AvatarFallback>{student.fallbackText}</AvatarFallback>
          </Avatar>
        ))}
      </div>
    </div>
  );
}
