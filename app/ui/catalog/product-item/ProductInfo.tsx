import { IProduct } from 'app/types/products.interface'
import { convertPrice } from 'app/utils/convertPrice'
import { FC } from 'react'
import { Text, View } from 'react-native'

interface IProductInfo {
	product: IProduct
}

export const ProductInfo: FC<IProductInfo> = ({ product }) => {
	return (
		<View className='my-3'>
			<Text className='font-bold text-base'>{product.name}</Text>
			<Text className='py-1.5'>{product.category?.name || 'No category'}</Text>
			<Text className='mt-1 font-normal text-sm text-center py-0.5 w-[55px] rounded-full text-white bg-[#47AA52]'>
				{convertPrice(Number(product.price))}
			</Text>
		</View>
	)
}
