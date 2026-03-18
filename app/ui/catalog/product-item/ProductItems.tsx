import { useTypedNavigation } from 'app/hooks/useTypedNavigation'
import { IProduct } from 'app/types/products.interface'
import { getMediaSource } from 'app/utils/getMediaSource'
import { FC } from 'react'
import { Image, Pressable, View } from 'react-native'
import { ProductInfo } from './ProductInfo'

interface IProductItems {
	product: IProduct
}

export const ProductItems: FC<IProductItems> = ({ product }) => {
	const { navigate } = useTypedNavigation()
	return (
		<View className='rounded-lg flex-col'>
			<Pressable
				onPress={() => navigate('Product', { slug: product.slug })}
				className='bg-gray-100 rounded-xl relative overflow-hidden p-5 flex items-center justify-center'
			>
				<Image source={getMediaSource(product.image)} width={130} height={130} />
			</Pressable>
			<ProductInfo product={product} />
		</View>
	)
}
