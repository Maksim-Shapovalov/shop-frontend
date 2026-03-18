import AsyncStorage from '@react-native-async-storage/async-storage'
import {
	createMigrate,
	FLUSH,
	PAUSE,
	PERSIST,
	REGISTER,
	persistReducer,
	REHYDRATE,
	PURGE,
	PersistConfig,
	persistStore
} from 'redux-persist'
import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { cartSlice } from './cart/cart.slice'

const persistConfig: PersistConfig<any> = {
	key: 'root',
	storage: AsyncStorage,
	whitelist: ['cart']
}

const rootReducer = combineReducers({
	cart: cartSlice.reducer
})

const persistedReducer = persistReducer<TypeRootState>(persistConfig, rootReducer)

export const store = configureStore({
	reducer: persistedReducer,
	middleware: getDefaultMiddleware =>
		getDefaultMiddleware({
			serializableCheck: {
				ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER]
			}
		})
})

export const persistor = persistStore(store)

export type TypeRootState = ReturnType<typeof rootReducer>
