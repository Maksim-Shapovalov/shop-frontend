import { ICategory } from './categories.interface'

export interface IProduct {
	id: number
	name: string
	slug: string
	description: string
	image: string
	price: number
	category: ICategory
	createdAt: Date
}
