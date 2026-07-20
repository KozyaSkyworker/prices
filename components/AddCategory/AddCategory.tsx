import { FC, useState } from 'react';
import { View } from 'react-native';
import Button from '../Button/Button';

import Input from '../Input/Input';
import styles from './styles';

interface IProps {
    createCategory: (category: string) => void
    btnText?: string
}

const AddCategory:FC<IProps> = ({createCategory, btnText = '+ Добавить'}) => {
    const [text, setText] = useState('');

    const handleAdd = () => {
        createCategory(text.trim())
        handleClear()
    }

    const handleClear = () => {
        setText('')
    }

    return (
        <View style={{...styles.wrapper}}>
            <Input handleClear={handleClear} onChangeText={(val) => setText(String(val))} text={text} placeholder={'Категория'} />
            <Button text={btnText} onPress={handleAdd} variant='add'/>
        </View>
    )
}

export default AddCategory