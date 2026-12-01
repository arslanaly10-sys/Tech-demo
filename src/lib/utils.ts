import { clsx, type ClassValue } from 'clsx'

/** Class name joiner used by the Magic UI components. Our class lists don't conflict, so no tailwind-merge. */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}
