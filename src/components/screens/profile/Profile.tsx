import { FC } from 'react'
import { View, Text, Image } from 'react-native'
import { useProfile } from './useProfile'
import { Layout } from '@/components/layout/Layout'
import { Heading } from 'app/ui/Heading'
import { useAuth } from 'app/hooks/useAuth'
import Button from 'app/ui/button/Button'
import { AuthService } from 'app/services/auth/auth.service'

const Profile: FC = () => {
	const { setUser } = useAuth()
	const { profile } = useProfile()
	console.log(profile)
	return (
		<Layout>
			<Heading isCenter>Profile</Heading>
			<View className='my-6 items-center justify-center'>
				<Image source={{ uri: profile?.avatar || '' }} className='w-40 h-40 rounded-full' />
				<Text className='text-black font-medium text-xl mt-2'>{profile?.name}</Text>
			</View>

			<View className='my-6 items-left'>
				<Text className='text-black font-medium text-xl border border-gray-400 rounded-lg pb-2 pt-4 px-3 mb-10'>
					Email: {profile?.email}
				</Text>
				<Text className='text-black font-medium text-xl border border-gray-400 rounded-lg pb-2 pt-4 px-3 mb-10'>
					Phone: {profile?.email}
				</Text>
				<Text className='text-black font-medium text-xl border border-gray-400 rounded-lg pb-2 pt-4 px-3 mb-10'>
					Address: {profile?.email}
				</Text>
				<Text className='text-black font-medium text-xl border border-gray-400 rounded-lg pb-2 pt-4 px-3'>
					City: {profile?.email}
				</Text>
			</View>
			<Button onPress={() => AuthService.logout().then(() => setUser(null))} className='mt-5'>
				Logout
			</Button>
		</Layout>
	)
}

export default Profile
