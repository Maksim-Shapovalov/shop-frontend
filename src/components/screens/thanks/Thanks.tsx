import React, { FC } from 'react'
import { View, Text } from 'react-native'
import { FontAwesome } from '@expo/vector-icons'

export const Thanks: FC = () => {
	return (
		<View className='justify-center items-center mt-40'>
			<FontAwesome name='check-circle' size={100} color='#61ab2c' />
			<Text className='text-5xl font-bold mt-8'>Thank you!</Text>
		</View>
	)
}
