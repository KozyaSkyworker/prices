export interface IShop {
    name: string;
    price: number
}

export interface IItem {
    category: string,
    shops: IShop[]
}

export type TCategories = string[]