import React from 'react';
import { MdOutlineTranslate } from "react-icons/md";
import { LuArrowDownUp } from "react-icons/lu";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";
import { useQuizStore } from "@/stores/useQuizStore";

interface Language {
  id: number;
  name: string;
  created: string;
}

interface LanguageSelectorProps {
  languages: Language[];
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ languages }) => {
  const { selectedLanguage, setSelectedLanguage } = useQuizStore();

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger className="flex items-center w-fit border rounded-full px-4 py-1 bg-background hover:bg-accent">
        <MdOutlineTranslate className="h-4 w-4 mr-2" />
        <p className="text-sm">{selectedLanguage}</p>
        <LuArrowDownUp className="h-4 w-4 ml-4" />
      </DropdownMenuTrigger>
      <DropdownMenuPortal>
        <DropdownMenuContent 
          align="start" 
          sideOffset={4}
          className="z-50"
        >
          {languages.map((language) => (
            <DropdownMenuItem
              key={language.id}
              onClick={() => setSelectedLanguage(language.name)}
              className="cursor-pointer"
            >
              {language.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenuPortal>
    </DropdownMenu>
  );
};

export default LanguageSelector;