import { useStripe } from '@stripe/stripe-react-native'
import { useMutation } from '@tanstack/react-query'
import { useActions } from 'app/hooks/useActions'
import { useAuth } from 'app/hooks/useAuth'
import { useCart } from 'app/hooks/useCart'
import { useTypedNavigation } from 'app/hooks/useTypedNavigation'
import { orderService } from 'app/services/order/order.service'

export const useCheckout = () => {
	const { items, total } = useCart()
	const { user } = useAuth()
	const { reset } = useActions()
	const { navigate } = useTypedNavigation()

	const { initPaymentSheet, presentPaymentSheet } = useStripe()
	useStripe()

	const { mutateAsync: placeOrder } = useMutation({
		mutationKey: ['place-order'],
		mutationFn: () =>
			orderService.placeOrder({
				items: items.map(item => ({
					quantity: item.quantity,
					price: item.price,
					productId: item.product.id
				}))
			})
	})

	const onCheckout = async () => {
		try {
			const { clientSecret } = await placeOrder()
			const { error } = await initPaymentSheet({
				merchantDisplayName: 'Your Merchant Name',
				paymentIntentClientSecret: clientSecret
			})
			if (error) {
				console.error('Error initializing payment sheet', error)
				return
			}
			const { error: paymentError } = await presentPaymentSheet()
			if (paymentError) {
				console.error('Error presenting payment sheet', paymentError)
				return
			}
			reset()
			navigate('Thanks')
		} catch (error) {
			console.error('Error checking out', error)
		}
	}

	return { onCheckout }
}
