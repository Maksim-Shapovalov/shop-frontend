import { Layout } from '@/components/layout/Layout'
import { FC } from 'react'
import { View, Text } from 'react-native'
import { useSearch } from './useSearch'
import { Heading } from 'app/ui/Heading'
import Field from 'app/ui/field/Field'
import { ISearchFormData } from './search.interface'
import Loading from 'app/ui/Loading'
import { Catalog } from 'app/ui/catalog/Catalog'

const Search: FC = () => {
	const { control, searchTerm, isLoading, products } = useSearch()
	return (
		<Layout>
			<Heading>Search</Heading>
			<View className='mt-3'>
				<Field<ISearchFormData>
					placeholder='Type something...'
					control={control}
					name='searchTerm'
					keyboardType='web-search'
				/>
			</View>
			{!!searchTerm ? (
				<View className='mt-2'>
					{isLoading ? <Loading /> : <Catalog products={products} />}
				</View>
			) : null}
		</Layout>
	)
}

export default Search
