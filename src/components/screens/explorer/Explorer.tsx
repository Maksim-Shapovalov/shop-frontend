import { Layout } from '@/components/layout/Layout'
import { FC } from 'react'
import { View, Text } from 'react-native'
import { useGetAllProducts } from './useGetAllProducts'
import Loading from 'app/ui/Loading'
import { Catalog } from 'app/ui/catalog/Catalog'

const Explorer: FC = () => {
	const { products, isLoading } = useGetAllProducts()
	return (
		<Layout>
			{isLoading ? <Loading /> : <Catalog title='Explorer' products={products} />}
		</Layout>
	)
}

export default Explorer
