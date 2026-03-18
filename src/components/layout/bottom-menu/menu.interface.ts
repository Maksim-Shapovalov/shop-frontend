import { RootStackParamList } from 'app/navigation/navigation.type'
import { TypeFeatherIconNames } from 'app/types/icon.interface'

export interface IMenuItem {
	icon: TypeFeatherIconNames
	path: keyof RootStackParamList
}

export type TypeNavigation = (screenName: keyof RootStackParamList) => void
