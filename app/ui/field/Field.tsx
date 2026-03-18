import { View, Text,TextInput } from "react-native"
import { IField } from "./field.interface"
import { JSX } from "react"
import cn from 'clsx'
import { Controller } from "react-hook-form"

const Field = <T extends Record<string, any>>({
    control,
    rules,
    name,
    className,
    ...rest
}: IField<T>): JSX.Element => {
    return (
       <Controller
			control={control}
			rules={rules}
			name={name}
			render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
				<>
					<View className={cn('bg-white w-full rounded-lg pb-3 pt-2.5 px-3 my-1.5', error ? 'border-red-500 border-2' : 'border-gray-300 border-2')}>
						<TextInput autoCapitalize='none' autoCorrect={false} autoComplete='off' onBlur={onBlur} onChangeText={onChange} value={(value || '').toString()} className='text-black text-base' placeholderTextColor='gray' {...rest} />
					</View>
					{error && <Text className='text-red-500'>{error.message}</Text>}
				</>
			)}
		/>
    )
}


export default Field