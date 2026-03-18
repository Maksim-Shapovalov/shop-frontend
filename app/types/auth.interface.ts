import { IUser } from './user.interface'

export interface IAuthFormData extends Pick<IUser, 'email' | 'password'> {}

export enum SecureStore {
	ACCESS_TOKEN = 'accessToken',
	REFRESH_TOKEN = 'refreshToken'
}

export enum EnumAsyncStorage {
	USER = 'user',
	SET_ITEM = 'setItem',
	GET_ITEM = 'getItem',
	REMOVE_ITEM = 'removeItem'
}
export interface ITokens {
	accessToken: string
	refreshToken: string
}

export interface IAuthResponse extends ITokens {
	user: IUser
}
