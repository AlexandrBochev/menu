import { CONTENT } from "@/lib/constants";
import type { MenuType } from "@/lib/types";
import type { ComponentProps } from "react";
import { Badge } from "./ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

type MenuCardProps = Omit<ComponentProps<"div">, "id"> & MenuType;

export const MenuCard = ({ title, price, img, desc, id, ...props }: MenuCardProps) => {
  return (
    <Card {...props} id={id?.toString()}>
      <CardHeader>
        <img
          src={img} alt={title}
          className="rounded-md border object-cover w-full h-50"
        />
        <div className="flex items-center justify-between mt-4">
          <CardTitle>{title}</CardTitle>
          <Badge>
            {CONTENT.currency}
            {price}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <CardDescription>{desc}</CardDescription>
      </CardContent>
    </Card>
  );
};
