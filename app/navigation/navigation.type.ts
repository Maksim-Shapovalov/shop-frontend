import { ComponentType } from 'react'
export type RootStackParamList = {
	Auth: undefined
	Home: undefined
	Explorer: undefined
	Favorites: undefined
	Search: undefined
	Cart: undefined
	Profile: undefined
	Thanks: undefined

	Category: { slug: string }
	Product: { slug: string }
}
export interface IRout {
	name: keyof RootStackParamList
	component: ComponentType
}
