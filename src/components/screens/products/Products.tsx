import { View, Text, Image } from 'react-native'
import { FC } from 'react'
import { useProduct } from './useProduct'
import Loading from 'app/ui/Loading'
import { Layout } from '@/components/layout/Layout'
import { getMediaSource } from 'app/utils/getMediaSource'
import { ProductHeader } from './ProductHeader'
import { ProductInfo } from './product-info/ProductInfo'
import { AddToCardButton } from './product-info/AddToCardButton'

export const Products: FC = () => {
	const { product, isLoading } = useProduct()
	if (isLoading) return <Loading />
	if (!product) return <Text>Product not found</Text>
	return (
		<Layout>
			<ProductHeader product={product} />
			<View className='items-center justify-center mt-4 '>
				<Image source={getMediaSource(product.image)} width={260} height={260} />
			</View>
			<ProductInfo product={product} />
			<AddToCardButton product={product} />
		</Layout>
	)
}
