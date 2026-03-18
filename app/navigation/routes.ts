import Auth from '@/components/screens/auth/Auth'
import { IRout } from './navigation.type'
import Home from '@/components/screens/home/Home'
import Search from '@/components/screens/search/Search'
import Favorites from '@/components/screens/favorites/Favorites'
import Profile from '@/components/screens/profile/Profile'
import Explorer from '@/components/screens/explorer/Explorer'
import { Cart } from '@/components/screens/Cart/Cart'
import { Category } from '@/components/screens/category/Category'
import { Products } from '@/components/screens/products/Products'
import { Thanks } from '@/components/screens/thanks/Thanks'

export const routes: IRout[] = [
	// {
	// 	name: 'Auth',
	// 	component: Auth
	// },
	{
		name: 'Home',
		component: Home
	},
	{
		name: 'Explorer',
		component: Explorer
	},

	{
		name: 'Search',
		component: Search
	},
	{
		name: 'Favorites',
		component: Favorites
	},
	{
		name: 'Profile',
		component: Profile
	},
	{
		name: 'Cart',
		component: Cart
	},
	{
		name: 'Category',
		component: Category
	},
	{
		name: 'Product',
		component: Products
	},
	{
		name: 'Thanks',
		component: Thanks
	}
]
