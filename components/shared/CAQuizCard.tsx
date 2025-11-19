import { Download } from "lucide-react";

interface CAQuizCardProps {
  title: string;
  subtitle: string;
  file?: string;
  showDownload?: boolean;
  quizName?: string;
  onClick?: () => void;
}

export default function CAQuizCard({
  title,
  subtitle,
  file,
  showDownload = false,
  quizName,
  onClick
}: CAQuizCardProps) {
  
  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent triggering the parent onClick
    
    if (file) {
      // Create an XMLHttpRequest
      const xhr = new XMLHttpRequest();
      xhr.open('GET', file, true);
      xhr.responseType = 'blob';

      xhr.onload = function () {
        if (this.status === 200) {
          // Create blob and download
          const blob = new Blob([this.response]);
          const url = window.URL.createObjectURL(blob);
          
          // Extract file extension from file or default to PDF
          const extension = file.split('.').pop() || 'pdf';
          const filename = `${quizName || title}.${extension}`;

          // Create temporary link for download
          const a = document.createElement('a');
          a.style.display = 'none';
          a.href = url;
          a.download = filename;
          document.body.appendChild(a);

          // Trigger download
          a.click();

          // Clean up
          window.URL.revokeObjectURL(url);
          document.body.removeChild(a);
        }
      };

      xhr.send();
    } else {
      console.error("Quiz file URL is missing");
    }
  };

  return (
    <div 
      className="group w-full flex flex-col items-start gap-3 rounded-xl px-4 py-4 hover:bg-primary transition-all duration-100 ease-in-out cursor-pointer shadow-[0px_0px_15px_-3px_rgba(0,_0,_0,_0.1)]"
      onClick={onClick}
    >
      <div className="w-full flex justify-between items-start">
        <p className="text-lg font-semibold group-hover:text-white">{title}</p>
        {showDownload && file && (
          <button 
            className="p-2 rounded-full bg-gray-100 group-hover:bg-white group-hover:text-primary transition-colors cursor-pointer"
            onClick={handleDownload}
          >
            <Download size={16} className="text-gray-700 group-hover:text-primary" />
          </button>
        )}
      </div>
      <p className="text-gray-700 group-hover:text-white">{subtitle}</p>
    </div>
  );
}