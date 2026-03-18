import { Layout } from '@/components/layout/Layout'
import { useCart } from 'app/hooks/useCart'
import Button from 'app/ui/button/Button'
import { Heading } from 'app/ui/Heading'
import { convertPrice } from 'app/utils/convertPrice'
import { FC } from 'react'
import { View, Text } from 'react-native'
import { CartItem } from './cart-item/CartItem'
import { useCheckout } from './useCheckout'

export const Cart: FC = () => {
	const { items, total } = useCart()
	const { onCheckout } = useCheckout()
	return (
		<>
			<Layout>
				<Heading>Cart</Heading>
				{items.length ? (
					items.map(item => <CartItem key={item.id} item={item} />)
				) : (
					// items.map(item => <Text key={item.id}>{item.product.price}</Text>)
					<Text className='mp-2'>Cart is empty</Text>
				)}
			</Layout>
			{items.length ? (
				<View className='bottom-8 absolute w-[90%] mx-5'>
					<Text className='font-bold text-2xl'>Total: {convertPrice(total)}</Text>
					<Button onPress={onCheckout} className='mt-1'>
						Checkout
					</Button>
				</View>
			) : null}
		</>
	)
}
