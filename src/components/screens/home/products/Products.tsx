import { FC } from 'react'
import { Text, View } from 'react-native'
import { useProducts } from './useProducts'
import Loading from 'app/ui/Loading'
import { Catalog } from 'app/ui/catalog/Catalog'

export const Products: FC = () => {
	const { products, isLoading } = useProducts()
	return isLoading ? <Loading /> : <Catalog title='Products' products={products} />
}
