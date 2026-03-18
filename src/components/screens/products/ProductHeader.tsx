import { FC, use } from 'react'
import { IProductComponent } from './product-info.interface'
import { Text, View } from 'react-native'
import { useTypedNavigation } from 'app/hooks/useTypedNavigation'
import { ProductButton } from './ProductButton'
import { FavoriteButton } from './favorite-button/Favorite.button'

export const ProductHeader: FC<IProductComponent> = ({ product }) => {
	const { goBack } = useTypedNavigation()
	return (
		<View>
			<View className='flex-row justify-between mg-2'>
				<ProductButton onPress={goBack} icon='chevron-left' iconSize={26} color='#555' />
				<FavoriteButton productId={product.id} />
			</View>
		</View>
	)
}
