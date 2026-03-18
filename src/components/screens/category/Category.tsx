import { FC } from 'react'
import { View, Text } from 'react-native'
import { useCategory } from './useCategory'
import { Layout } from '@/components/layout/Layout'
import Loading from 'app/ui/Loading'
import { Catalog } from 'app/ui/catalog/Catalog'

export const Category: FC = () => {
	const { category, product, isLoading } = useCategory()
	if (isLoading) return <Loading />
	return (
		<Layout>
			{category ? <Catalog title={category.name} products={product} /> : <Text></Text>}
		</Layout>
	)
}
