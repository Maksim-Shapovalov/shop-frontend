import { IAuthFormData } from 'app/types/auth.interface'
import Field from 'app/ui/field/Field'
import { FC } from 'react'
import { Control } from 'react-hook-form'
import { View } from 'react-native'

interface IAuthFields {
	control: Control<IAuthFormData>
}

const AuthFields: FC<IAuthFields> = ({ control }) => {
	return (
		<>
			<Field<IAuthFormData>
				name='email'
				control={control}
				placeholder='Enter email'
				rules={{
					required: 'Email is required',
					pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email' }
				}}
				keyboardType='email-address'
			/>
			<Field<IAuthFormData>
				name='password'
				control={control}
				placeholder='Enter password'
				secureTextEntry
				rules={{
					required: 'Password is required',
					minLength: { value: 8, message: 'Password must be at least 8 characters long' }
				}}
			/>
		</>
	)
}

export default AuthFields
