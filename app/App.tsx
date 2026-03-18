import 'global.css'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { StatusBar, Text } from 'react-native'
import React from 'react'
import Toast from 'react-native-toast-message'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import Navigation from 'app/navigation/Navigations'
import AuthProvider from 'app/providers/auth/AuthProvider'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { persistor, store } from './store/store'
import { StripeProvider } from '@stripe/stripe-react-native'
const queryClient = new QueryClient({
	defaultOptions: {
		queries: {
			refetchOnWindowFocus: false
		}
	}
})
export default function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<Provider store={store}>
				<PersistGate persistor={persistor} loading={null}>
					<AuthProvider>
						<SafeAreaProvider>
							<StripeProvider publishableKey={process.env.STRIPE_KEY as string}>
								<Navigation />
							</StripeProvider>
						</SafeAreaProvider>
					</AuthProvider>

					<StatusBar hidden />
					<Toast />
				</PersistGate>
			</Provider>
		</QueryClientProvider>
	)
}
