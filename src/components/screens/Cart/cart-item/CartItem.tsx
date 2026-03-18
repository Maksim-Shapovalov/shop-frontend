import { useTypedNavigation } from 'app/hooks/useTypedNavigation'
import { ICartItem } from 'app/types/cart.interface'
import { convertPrice } from 'app/utils/convertPrice'
import { getMediaSource } from 'app/utils/getMediaSource'
import { FC } from 'react'
import { Image, Pressable, Text, View } from 'react-native'
import { CartActions } from './cartAction'

interface ICartItemProps {
	item: ICartItem
}

export const CartItem: FC<ICartItemProps> = ({ item }) => {
	const { navigate } = useTypedNavigation()
	return (
		<View className='flex-row mt-5'>
			<Pressable
				onPress={() => navigate('Product', { slug: item.product.slug })}
				className='bg-gray-100 rounded-xl overflow-hidden py-3 px-3 items-center w-28'
			>
				<Image source={getMediaSource(item.product.image)} width={80} height={80} />
			</Pressable>

			<View className='ml-5 mt-2'>
				<Text className='font-semibold text-xl'>{item.product.name}</Text>
				<Text className='mt-1'>{convertPrice(item.product.price)}</Text>
				<CartActions item={item} />
			</View>
		</View>
	)
}
