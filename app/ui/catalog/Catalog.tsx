import { FC } from 'react'
import { ICatalog } from './catalog.interface'
import { Text, View } from 'react-native'
import { Heading } from '../Heading'
import { ProductItems } from './product-item/ProductItems'

export const Catalog: FC<ICatalog> = ({ title, products }) => {
	return (
		<View className='mb-16'>
			{title && <Heading>{title}</Heading>}
			{products?.length ? (
				<View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 16 }}>
					{products.map(product => (
						<View key={product.id} style={{ width: '50%', padding: 10 }}>
							<ProductItems product={product} />
						</View>
					))}
				</View>
			) : (
				<Text className='mt-2'>No products found</Text>
			)}
		</View>
	)
}
