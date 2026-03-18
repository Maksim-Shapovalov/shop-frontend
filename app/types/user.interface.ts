import { IProduct } from './products.interface'

export interface IUser {
	id: string
	email: string
	password: string
	name: string
	avatar: string
	favorites: IProduct[]
}
