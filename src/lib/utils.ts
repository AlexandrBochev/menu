import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { CategoryType } from "./types"
import { CONTENT } from "./constants"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getCategories = (data: { category: CategoryType }[]) => {
  const categories = new Set(data.map(item => item.category))
  return [CONTENT.all, ...categories]
}