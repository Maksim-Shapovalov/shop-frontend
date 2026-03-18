import { EnumAsyncStorage, IAuthResponse, ITokens, SecureStore } from 'app/types/auth.interface'
import { deleteItemAsync, getItemAsync, setItemAsync } from 'expo-secure-store'

export const getAccessToken = async () => {
	const accessToken = await getItemAsync(SecureStore.ACCESS_TOKEN)
	return accessToken || null
}

export const getRefreshToken = async () => {
	const refreshToken = await getItemAsync(SecureStore.REFRESH_TOKEN)
	return refreshToken || null
}

export const setTokens = async (tokens: ITokens) => {
	await setItemAsync(SecureStore.ACCESS_TOKEN, tokens.accessToken)
	await setItemAsync(SecureStore.REFRESH_TOKEN, tokens.refreshToken)
}
export const SaveTokensStorage = async (tokens: ITokens) => {
	await setItemAsync(SecureStore.ACCESS_TOKEN, tokens.accessToken)
	await setItemAsync(SecureStore.REFRESH_TOKEN, tokens.refreshToken)
}

export const DeleteTokensStorage = async () => {
	await deleteItemAsync(SecureStore.ACCESS_TOKEN)
	await deleteItemAsync(SecureStore.REFRESH_TOKEN)
}

export const getUserFromStorage = async () => {
	try {
		const user = await getItemAsync(EnumAsyncStorage.USER)
		return user ? JSON.parse(user) : '{}'
	} catch (error) {
		return null
	}
}

export const SaveUserToStorage = async (data: IAuthResponse) => {
	await SaveTokensStorage(data)
	try {
		await setItemAsync(EnumAsyncStorage.USER, JSON.stringify(data.user))
	} catch (error) {}
}
