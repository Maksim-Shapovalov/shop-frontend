import { TypeRootState } from 'app/store/store'
import { TypedUseSelectorHook, useSelector } from 'react-redux'

export const useTypedSelected: TypedUseSelectorHook<TypeRootState> = useSelector
