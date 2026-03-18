import { RootStackParamList } from 'app/navigation/navigation.type'
import { RouteProp, useRoute } from '@react-navigation/native'

export const useTypedRoute = <N extends keyof RootStackParamList>() =>
	useRoute<RouteProp<RootStackParamList, N>>()
