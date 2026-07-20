import { FC } from 'react';
import { TextInput, View } from 'react-native';

import Button from '../Button/Button';
import styles from './styles';

interface IProps{
    placeholder?: string
    text?: string | number
    mode?: 'text' | 'numeric'
    handleClear?: () => void
    onChangeText?: (value: number | undefined | string) => void;
}

const Input:FC<IProps> = ({placeholder, text, handleClear, onChangeText, mode = 'text'}) => {
    const displayValue = text !== undefined && text !== null ? String(text) : '';

    const showClear =
        text !== undefined &&
        text !== null &&
        !(typeof text === 'string' && text === '');

    return (
        <View style={{...styles.inputWrapper}}>
            <TextInput placeholder={placeholder} inputMode={mode} value={displayValue} onChangeText={onChangeText} style={{...styles.input}}/>
            {showClear && <Button text={'x'} onPress={handleClear} />}
        </View>
    )
}

export default Input