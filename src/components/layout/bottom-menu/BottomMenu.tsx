import { FC } from "react";
import { View, Text } from "react-native";
import { TypeNavigation } from "./menu.interface";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MenuItem from "./Menu.item";
import { menuData } from "./menu.data";


interface IBottomMenuProps {
    nav: TypeNavigation
    currentRoute?: string
}

const BottomMenu: FC<IBottomMenuProps> = props => {
    const { bottom } = useSafeAreaInsets()
	return (
		<View className={`pt-5 px-2 flex-row justify-between items-center w-full border-t border-t-solid border-t-[#bbbbbb] bg-white`} style={{ paddingBottom: bottom + 20}}>
			{menuData.map((item) => (
				<MenuItem key={item.path} item={item} {...props} />
			))}
		</View>
	)
}

export default BottomMenu