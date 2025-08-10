import type { CategoryType } from "@/lib/types";
import type { NavigationMenuProps } from "@radix-ui/react-navigation-menu";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@radix-ui/react-navigation-menu";
import { useState } from "react";
import { Button } from "./ui/button";
import { CONTENT } from "@/lib/constants";

type NavigationProps = NavigationMenuProps & {
  categories: CategoryType[];
  onCategoryChange: (category: CategoryType) => void;
};

export const Navigation = ({ categories, onCategoryChange, ...props }: NavigationProps) => {                          
  const [activeCategory, setActiveCategory] = useState(CONTENT.all);

  const handleCategoryChange = (category: CategoryType) => {
    setActiveCategory(category);
    onCategoryChange(category);
  };

  return (
    <NavigationMenu {...props}>
      <NavigationMenuList className="flex gap-2">
        {categories?.map((category) => (
          <NavigationMenuItem key={category}>
            <Button
              variant={activeCategory === category ? "default" : "outline"}
              onClick={() => handleCategoryChange(category)}
            >
              {category}
            </Button>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
    </NavigationMenu>
  );
};
