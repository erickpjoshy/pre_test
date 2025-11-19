import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface Student {
  id: string;
  imageUrl: string;
  altText: string;
  fallbackText: string;
}

interface StudentsCountPillProps {
  students: Student[];
  studentCount: string;
}

export default function StudentsCountPill({ students, studentCount }: StudentsCountPillProps) {
  return (
    <div className="inline-flex w-fit items-center bg-white rounded-full p-1 shadow-sm border">
      <div className="flex -space-x-3 mr-2">
        {students.map((student) => (
          <Avatar key={student.id} className="h-8 w-8 border-2 border-white">
            <AvatarImage src={student.imageUrl} alt={student.altText} />
            <AvatarFallback>{student.fallbackText}</AvatarFallback>
          </Avatar>
        ))}
      </div>
      <span className="text-sm text-teal_blue font-medium pl-1 pr-2">{studentCount}+ Students</span>
    </div>
  );
}