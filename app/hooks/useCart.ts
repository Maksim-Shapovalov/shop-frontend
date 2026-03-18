import { useTypedSelected } from './useTypedSelected'

export const useCart = () => {
	const items = useTypedSelected(state => state.cart.items)

	const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0)
	console.log(items)
	console.log(total)

	return { items, total }
}
