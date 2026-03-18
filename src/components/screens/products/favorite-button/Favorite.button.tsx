import React, { FC } from 'react'
import { useProfile } from '../../profile/useProfile'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { UsersService } from 'app/services/users/users.service'
import { ProductButton } from '../ProductButton'
import { MaterialCommunityIcons } from '@expo/vector-icons'

interface IFavoriteButton {
	productId: number
}
export const FavoriteButton: FC<IFavoriteButton> = ({ productId }) => {
	const { profile } = useProfile()
	const queryClient = useQueryClient()
	const { mutate } = useMutation({
		mutationFn: () => UsersService.toggleFavorite(productId),
		mutationKey: ['toggle favorite'],

		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['get profile'] })
		}
	})

	if (!profile) return null

	const isExist = profile.favorites.some(favorite => favorite.id === productId)
	return (
		<ProductButton onPress={() => mutate()}>
			{isExist ? (
				<MaterialCommunityIcons name='heart' size={22} color='#DC3F41' />
			) : (
				<MaterialCommunityIcons name='heart-outline' size={22} color='#555' />
			)}
		</ProductButton>
	)
}
