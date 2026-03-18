import { useProfile } from '../profile/useProfile'
import { View, Text, Pressable } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTypedNavigation } from 'app/hooks/useTypedNavigation'

export const Header = () => {
	const { navigate } = useTypedNavigation()
	const { profile } = useProfile()
	return (
		<View className='flex-row items-center justify-between'>
			<Text className='font-medium text-2xl'>Hello, {profile?.name}!</Text>
			<Pressable onPress={() => navigate('Cart')}>
				<Ionicons name='cart' size={26} color='#374151' />
			</Pressable>
		</View>
	)
}
