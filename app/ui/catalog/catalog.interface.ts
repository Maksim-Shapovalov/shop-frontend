import { IProduct } from 'app/types/products.interface'

export interface ICatalog {
	title?: string
	products?: IProduct[]
}
