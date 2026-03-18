import { FC } from "react"
import RnToast, {BaseToast} from "react-native-toast-message"
const options = (primaryColor: string) =>{
    return {
        style: {
            backgroundColor: '#080808', borderLeftColor: primaryColor, borderLeftWidth: 4
        },
        text1Style: {
            color: '#fff', fontSize: 16
        },
        text2Style: {
            fontSize: 14
        }
    }
}

const Toast: FC = () => {
    return (
        <RnToast topOffset={50} config={{
            success: props => <BaseToast {...props} {...options('#67E768')} />,
            error: props => <BaseToast {...props} {...options('#ff4949')} />,
            info: props => <BaseToast {...props} {...options('#65d4ff')} />,
            warning: props => <BaseToast {...props} {...options('#FFFF00')} />,
        }} />
    )
}

export default Toast