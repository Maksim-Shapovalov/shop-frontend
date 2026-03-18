import { FC } from 'react'
import { Pressable, View, Text } from 'react-native'
import { useGetAllCategories } from './useGetAllCetegories'
import { useTypedNavigation } from 'app/hooks/useTypedNavigation'
import Loading from 'app/ui/Loading'
import { Heading } from 'app/ui/Heading'
import { getMediaSource } from 'app/utils/getMediaSource'
import { Image } from 'expo-image'

const IMAGE_SIZE = 50

export const Categories: FC = () => {
	const { categories, isLoading } = useGetAllCategories()
	const { navigate } = useTypedNavigation()

	return isLoading ? (
		<Loading />
	) : (
		<View className='flex flex-col mt-5 mb-4'>
			<Heading>Categories</Heading>
			<View className='flex-row justify-center mt-5'>
				{categories?.map(category => (
					<Pressable
						onPress={() => navigate('Category', { slug: category.slug })}
						key={category.id}
						className='rounded-xl bg-gray-100 p-5 mx-2'
					>
						{category.image ? (
							<Image
								source={getMediaSource(category.image)}
								style={{ width: IMAGE_SIZE, height: IMAGE_SIZE, borderRadius: 8 }}
								contentFit='cover'
								onError={e =>
									console.warn('Category image failed:', category.name, e)
								}
							/>
						) : (
							<View
								style={{
									width: IMAGE_SIZE,
									height: IMAGE_SIZE,
									borderRadius: 8,
									backgroundColor: '#d1d5db'
								}}
							/>
						)}
						<Text className='font-normal text-xs text-center mt-2'>
							{category.name}
						</Text>
					</Pressable>
				))}
			</View>
		</View>
	)
}
