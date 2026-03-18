import { useActions } from 'app/hooks/useActions'
import { useCart } from 'app/hooks/useCart'
import { IProduct } from 'app/types/products.interface'
import Button from 'app/ui/button/Button'
import { FC } from 'react'
import { View } from 'react-native'

interface IAddToCardButton {
	product: IProduct
}
export const AddToCardButton: FC<IAddToCardButton> = ({ product }) => {
	const { addToCart, removeFromCart } = useActions()
	const { items } = useCart()

	const currentElement = items.find(item => item.product.id === product.id)

	return (
		<Button
			onPress={() =>
				currentElement
					? removeFromCart({ id: currentElement.id })
					: addToCart({ product, price: product.price, quantity: 1 })
			}
			className='mt-6'
		>
			{currentElement ? 'Remove from cart' : 'Add to cart'}
		</Button>
	)
}
