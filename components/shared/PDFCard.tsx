import { TranslateIcon } from '@/public/assets/SvgIcons';
import { GoDownload } from 'react-icons/go';

interface PDFCardProps {
  title: string;
  language: string;
  pdfFile: string;
}

export default function PDFCard({ title, language, pdfFile }: PDFCardProps) {
  return (
    <div
      className="group rounded-xl p-4 bg-white hover:bg-primary hover:text-white transition-all duration-300 ease-in-out"
      style={{ boxShadow: '0px 4px 25px 0px rgba(116, 116, 116, 0.10)' }}
    >
      <p className="text-lg font-semibold">{title}</p>
      <div className="flex justify-between">
        <div className="flex gap-2 items-center text-sm font-medium mt-2 text-[#595959] group-hover:text-white transition-all duration-300 ease-in-out">
          <TranslateIcon /> <p>{language}</p>
        </div>
        <a
          href={pdfFile}
          target="_blank"
          download
          className="flex gap-2 items-center text-base font-medium mt-2 text-primary group-hover:text-white transition-all duration-300 ease-in-out"
        >
          <GoDownload size={16} />
          <p>Download</p>
        </a>
      </div>
    </div>
  );
}
