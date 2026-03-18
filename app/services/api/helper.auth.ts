import axios from 'axios'
import { getRefreshToken, SaveTokensStorage } from '../auth/auth.helper'
import { IAuthResponse } from 'app/types/auth.interface'
import { API_URL, getAuthUrl } from 'app/config/api.config'

export const getNewTokens = async () => {
	try {
		const refreshToken = await getRefreshToken()

		const response = await axios.post<string, { data: IAuthResponse }>(
			API_URL + getAuthUrl('/login/access-token'),
			{ refreshToken },
			{
				headers: {
					'Content-Type': 'application/json'
				}
			}
		)

		if (response.data.accessToken) await SaveTokensStorage(response.data)

		return response
	} catch (error) {}
}
