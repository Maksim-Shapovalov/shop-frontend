import { useActions } from 'app/hooks/useActions'
import { useCart } from 'app/hooks/useCart'
import { ICartItem } from 'app/types/cart.interface'
import { FC } from 'react'
import { Pressable, View, Text } from 'react-native'
import { AntDesign } from '@expo/vector-icons'

interface ICartActions {
	item: ICartItem
}
export const CartActions: FC<ICartActions> = ({ item }) => {
	const { removeFromCart, changeQuantity } = useActions()

	const { items } = useCart()
	const quantity = items.find(cartItem => cartItem.id === item.id)?.quantity
	return (
		<View className='mt-4 flex-row items-center gap-x-4'>
			<Pressable
				onPress={() => changeQuantity({ id: item.id, type: 'minus' })}
				disabled={quantity === 1}
			>
				<AntDesign name='minus' size={20} />
			</Pressable>

			<Text>{quantity}</Text>
			<Pressable onPress={() => changeQuantity({ id: item.id, type: 'plus' })}>
				<AntDesign name='plus' size={20} />
			</Pressable>
		</View>
	)
}
