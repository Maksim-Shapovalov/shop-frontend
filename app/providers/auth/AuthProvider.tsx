import { createContext, FC, PropsWithChildren, useEffect, useState } from 'react'
import { IContext, TypeUserState } from './auth-provider.interface'
import { SplashScreen } from 'expo-router'
import { getAccessToken, getUserFromStorage } from 'app/services/auth/auth.helper'
import { IUser } from 'app/types/user.interface'

export const AuthContext = createContext({} as IContext)

let ignore = SplashScreen.preventAutoHideAsync()

const AuthProvider: FC<PropsWithChildren> = ({ children }) => {
	const [user, setUser] = useState<TypeUserState>({} as IUser)

	useEffect(() => {
		let isMounted = true

		const checkAccessToken = async () => {
			try {
				const accessToken = await getAccessToken()
				if (accessToken) {
					const user = await getUserFromStorage()
					if (isMounted) {
						setUser(user)
					}
				}
			} catch (error) {
				console.log(error)
			} finally {
				await SplashScreen.hideAsync()
			}
		}
		let ignore = checkAccessToken()

		return () => {
			isMounted = false
		}
	}, [])

	return <AuthContext.Provider value={{ user, setUser }}>{children}</AuthContext.Provider>
}

export default AuthProvider
