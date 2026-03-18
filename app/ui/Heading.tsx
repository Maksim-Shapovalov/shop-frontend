    import { FC, PropsWithChildren } from "react"
    import { View } from "react-native"
    import { Text } from "react-native"
    import cn  from 'clsx'
    interface IHeadingProps {
   
    isCenter?: boolean
    className?: string
}


export const Heading: FC<PropsWithChildren<IHeadingProps>> = ({children, isCenter = false , className }) => {
    return (
        <Text className={cn('text-black font-medium text-xl', isCenter && 'text-center', className)}>{children}</Text>
    )
}