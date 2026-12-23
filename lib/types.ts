export type Category = 'food' | 'shopping' | 'travel'

export type Spending = Record<Category, number>

export interface Profile {
  firstName: string
  lastName: string
  phone: string
  salary: number
  foodLimit: number
  shoppingLimit: number
  travelLimit: number
}

export const CATEGORY_LABEL: Record<Category, string> = {
  food: 'Food & Dining',
  shopping: 'Shopping',
  travel: 'Travel',
}
