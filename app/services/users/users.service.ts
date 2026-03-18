import { getUsersUrl } from 'app/config/api.config'
import { request } from '../api/request.api'
import { IUser } from 'app/types/user.interface'

export const UsersService = {
	async getMe() {
		return request<IUser>({
			url: getUsersUrl('/me'),
			method: 'GET'
		})
	},

	async toggleFavorite(productId: number) {
		return request<IUser>({
			url: getUsersUrl(`/profile/favorites/${productId}`),
			method: 'PATCH'
		})
	}
}
