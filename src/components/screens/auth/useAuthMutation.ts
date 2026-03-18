import { useMutation } from '@tanstack/react-query'
import { useMemo } from 'react'
import { UseFormReset } from 'react-hook-form'
import Toast from 'react-native-toast-message'
import { AxiosError } from 'axios'
import { IAuthFormData } from 'app/types/auth.interface'
import { useAuth } from 'app/hooks/useAuth'
import { AuthService } from 'app/services/auth/auth.service'

const getErrorMessage = (error: unknown, fallback: string): string => {
	if (error instanceof AxiosError && error.response?.data?.message) {
		const msg = error.response.data.message
		return Array.isArray(msg) ? msg[0] : String(msg)
	}
	return fallback
}

export const useAuthMutation = (reset: UseFormReset<IAuthFormData>) => {
	const { setUser } = useAuth()

	const { mutate: loginSync, isPending: isLoginLoading } = useMutation({
		mutationKey: ['login'],
		mutationFn: ({ email, password }: IAuthFormData) =>
			AuthService.main('login', email, password),
		onSuccess(data) {
			reset()
			setUser(data.user)
		},
		onError(error) {
			const message =
				error instanceof AxiosError && error.response?.status === 409
					? 'Неверный email или пароль'
					: getErrorMessage(error, 'Ошибка входа')
			Toast.show({ text1: 'Вход', text2: message, type: 'error' })
		}
	})

	const { mutate: registerSync, isPending: isRegisterLoading } = useMutation({
		mutationKey: ['register'],
		mutationFn: ({ email, password }: IAuthFormData) =>
			AuthService.main('registration', email, password),
		onSuccess(data) {
			reset()
			setUser(data.user)
		},
		onError(error) {
			const message =
				error instanceof AxiosError && error.response?.status === 409
					? 'Пользователь с таким email уже зарегистрирован'
					: getErrorMessage(error, 'Ошибка регистрации')
			Toast.show({ text1: 'Регистрация', text2: message, type: 'error' })
		}
	})

	return useMemo(
		() => ({ loginSync, registerSync, isLoading: isLoginLoading || isRegisterLoading }),
		[isLoginLoading, isRegisterLoading]
	)
}
