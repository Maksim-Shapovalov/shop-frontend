import { FC, useRef, useState } from 'react'
import { View, Text, Pressable } from 'react-native'
import { SubmitHandler, useForm } from 'react-hook-form'
import AuthFields from './AuthFields'
import { useAuthMutation } from './useAuthMutation'
import Loading from 'app/ui/Loading'
import { IAuthFormData } from 'app/types/auth.interface'
import Button from 'app/ui/button/Button'

const Auth: FC = () => {
	const [isReg, setIsReg] = useState(false)
	const isRegRef = useRef(isReg)
	isRegRef.current = isReg

	const { handleSubmit, reset, control } = useForm<IAuthFormData>({
		mode: 'onChange'
	})

	const { loginSync, registerSync, isLoading } = useAuthMutation(reset)

	const onSubmit: SubmitHandler<IAuthFormData> = data => {
		console.log(data, isRegRef.current)
		if (isRegRef.current) {
			registerSync(data)
		} else {
			loginSync(data)
		}
	}
	// const isLoading = false
	return (
		<View className='mx-2 items-center justify-center h-full'>
			<View className='w-9/12'>
				<Text className='text-center text-black text-3xl font-medium mb-8'>
					{isReg ? 'Sign up' : 'login'}
				</Text>
				{isLoading ? (
					<Loading />
				) : (
					<>
						<AuthFields control={control} />
						<Button onPress={handleSubmit(onSubmit)} className='mb-6'>
							{isReg ? 'Sign up' : 'login'}
						</Button>
						<Pressable onPress={() => setIsReg(!isReg)}>
							<Text className='text-black text-center text-base mt-6'>
								{isReg ? 'Already have an account? ' : "Don't have an account? "}
								<Text className='text-[#47AA52]'>
									{isReg ? 'Login' : 'Sign Up'}
								</Text>
							</Text>
						</Pressable>
					</>
				)}
			</View>
		</View>
	)
}

export default Auth
