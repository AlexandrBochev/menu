import { useState } from "react";
import { CONTENT } from "./constants";
import type { CategoryType, MenuType } from "./types";

export const useMenu = (data: MenuType[]) => {
  const [menu, setMenu] = useState(data);

  const handleCategoryChange = (category: CategoryType) => {
    if (category === CONTENT.all) {
      setMenu(data);
      return;
    }
    const filteredMenu = data.filter((item) => item.category === category);
    setMenu(filteredMenu);
  };

  return { menu, handleCategoryChange };
};
