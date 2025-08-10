import { CONTENT } from "@/lib/constants";
import type { CategoryType } from "@/lib/types";
import type { HTMLAttributes } from "react";
import { Navigation } from "./navigation";

type HeaderProps = HTMLAttributes<HTMLElement> & {
  categories: CategoryType[];
  onCategoryChange: (category: CategoryType) => void;
};

export const Header = ({
  categories,
  onCategoryChange,
  ...props
}: HeaderProps) => {
  return (
    <header {...props} className="header">
      <div className="flex flex-col items-center">
        <h1 className="text-4xl capitalize">{CONTENT.title}</h1>
        <div className="w-26 h-0.5 bg-primary mt-2" />
      </div>
      <Navigation categories={categories} onCategoryChange={onCategoryChange} />
    </header>
  );
};
