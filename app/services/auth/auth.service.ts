import { EnumAsyncStorage, IAuthResponse } from 'app/types/auth.interface'
import { request } from '../api/request.api'
import { DeleteTokensStorage, SaveTokensStorage, SaveUserToStorage } from './auth.helper'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { getAuthUrl } from 'app/config/api.config'

export const AuthService = {
	async main(variant: 'login' | 'registration', email: string, password: string) {
		const response = await request<IAuthResponse>({
			url: getAuthUrl(`/${variant === 'registration' ? 'registration' : 'login'}`),
			method: 'POST',
			data: { email, password }
		})

		if (response.accessToken) {
			await SaveTokensStorage(response)
			if (response.user) await SaveUserToStorage(response)
		}

		return response
	},

	async logout() {
		await DeleteTokensStorage()
		await AsyncStorage.removeItem(EnumAsyncStorage.USER)
	}
}
