import { Control, FieldPath, FieldValues, RegisterOptions } from "react-hook-form"
import { TextInputProps } from "react-native"

export interface IField<T extends FieldValues> extends Omit<TextInputProps, 'value' | 'onChange' | 'onChangeText'> {
	control: Control<T>
	name: FieldPath<T>
	rules?: Omit<RegisterOptions<T, FieldPath<T>>, 'valueAsNumber' | 'valueAsDate' | 'setValueAs' | 'disabled'>
} 