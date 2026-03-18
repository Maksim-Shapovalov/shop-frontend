import { FC, useEffect, useState } from 'react'

import PrivateNavigator from './PrivateNavigator'
import { useAuth } from '../hooks/useAuth'
import {
	NavigationContainer,
	NavigationIndependentTree,
	useNavigationContainerRef
} from '@react-navigation/native'
import { useCheckAuth } from '../providers/auth/useCheckAuth'
import BottomMenu from '@/components/layout/bottom-menu/BottomMenu'

// const Stack = createNativeStackNavigator<RootStackParamList>()
const Navigation: FC = () => {
	const { user } = useAuth()
	const [currentRoute, setCurrentRoute] = useState<string | undefined>(undefined)
	const navRef = useNavigationContainerRef()
	useEffect(() => {
		setCurrentRoute(navRef.getCurrentRoute()?.name)
		const listener = navRef.addListener('state', () =>
			setCurrentRoute(navRef.getCurrentRoute()?.name)
		)

		return () => {
			navRef.removeListener('state', listener)
		}
	}, [])

	useCheckAuth(currentRoute)
	return (
		<NavigationIndependentTree>
			<NavigationContainer ref={navRef}>
				<PrivateNavigator />
				{user && currentRoute && (
					<BottomMenu nav={navRef.navigate} currentRoute={currentRoute} />
				)}
			</NavigationContainer>
		</NavigationIndependentTree>
	)

	// <Stack.Navigator
	// 	screenOptions={{
	// 		headerShown: false,
	// 		contentStyle: {
	// 			backgroundColor: '#fff'
	// 		}
	// 	}}
	// >
	// 	{routes.map(route => (
	// 		<Stack.Screen key={route.name} {...route} />
	// 	))}
	// </Stack.Navigator>
}

export default Navigation
