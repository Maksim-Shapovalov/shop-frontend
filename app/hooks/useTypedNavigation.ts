import { NavigationProp, useNavigation } from '@react-navigation/native'
import { RootStackParamList } from '../navigation/navigation.type'

export const useTypedNavigation = () => useNavigation<NavigationProp<RootStackParamList>>()
