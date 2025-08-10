import type { MenuType } from "@/lib/types";
import { type HTMLAttributes } from "react";
import { MenuCard } from "./menu-card";

type MenuProps = HTMLAttributes<HTMLElement> & {
  menu: MenuType[];
};

export const Menu = ({ menu, ...props }: MenuProps) => {
  return (
    <section {...props}>
      {menu?.map((item) => (
        <MenuCard key={item.id} {...item} className="hover:scale-102 hover:shadow-lg transition" />
      ))}
    </section>
  )
}