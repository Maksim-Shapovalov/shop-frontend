import { getProductsUrl } from 'app/config/api.config'
import { request } from '../api/request.api'
import { IProduct } from 'app/types/products.interface'

export const productsService = {
	async getAll(searchTerm?: string) {
		return request<IProduct[]>({
			url: getProductsUrl(''),
			method: 'GET',
			params: searchTerm ? { searchTerm } : undefined
		})
	},

	async getBySlug(slug: string) {
		return request<IProduct>({
			url: getProductsUrl(`slug/${slug}`),
			method: 'GET'
		})
	},

	async getByCategorySlug(slug: string) {
		return request<IProduct[]>({
			url: getProductsUrl(`category/${slug}`),
			method: 'GET',
			data: { categorySlug: slug }
		})
	}
}
