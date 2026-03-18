import { IProduct } from './products.interface'

export interface ICartItem {
	id: number
	product: IProduct
	price: number
	quantity: number
}
