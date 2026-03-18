import { ICategory } from 'app/types/categories.interface'
import { request } from '../api/request.api'
import { getCategoriesUrl } from 'app/config/api.config'

export const categoryService = {
	getAll: async () => {
		return request<ICategory[]>({
			url: getCategoriesUrl(''),
			method: 'GET'
		})
	},
	getBySlug: async (slug: string) => {
		return request<ICategory>({
			url: getCategoriesUrl(`slug/${slug}`),
			method: 'GET'
		})
	}
}
