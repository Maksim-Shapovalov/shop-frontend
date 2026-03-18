import { IOrder } from 'app/types/order.interface'
import { request } from '../api/request.api'
import { getOrdersUrl } from 'app/config/api.config'

type TypeData = {
	items: {
		quantity: number
		price: number
		productId: number
	}[]
}
export const orderService = {
	async getAll() {
		return request<IOrder[]>({ url: getOrdersUrl(''), method: 'GET' })
	},

	async getUserById() {
		return request<IOrder>({ url: getOrdersUrl('/by-user'), method: 'GET' })
	},

	async placeOrder(data: TypeData) {
		return request<{ clientSecret: string }>({
			url: getOrdersUrl(''),
			method: 'POST',
			data
		})
	}
}
