import { FC, useState } from 'react';
import { View } from 'react-native';
import Button from '../Button/Button';

import Input from '../Input/Input';
import styles from './styles';

interface IProps {
    createCategory: (shop: string, price: number) => void
}

const AddRecord:FC<IProps> = ({createCategory}) => {
    const [formData, setFormData] = useState({
        shop: '',
        price: 0,
    });

    const handleAdd = () => {
        createCategory(formData.shop.trim(), formData.price)
        setFormData({shop: '', price: 0})
    }

    const onChange = (newVal: number | string, field: 'shop' | 'price') => {
        setFormData(prev => ({...prev, [field]: newVal}))
    }

    const handleClear = (field: 'shop' | 'price') => {
        if (field === 'shop') {
            setFormData(prev => ({...prev, shop: ''}))
        } else {
            setFormData(prev => ({...prev, price: 0}))
        }
    }

    return (
        <View style={{...styles.wrapper}}>
            <Input placeholder={'Магазин'} text={formData.shop} handleClear={()=>{handleClear('shop')}} onChangeText={(shop) => onChange(String(shop), 'shop')}/>
            <Input mode='numeric' placeholder='Цена' text={formData.price} handleClear={()=>{handleClear('price')}} onChangeText={(price) => onChange(Number(price), 'price')}/>
            <Button text={"+ Запись"} onPress={handleAdd} variant='add'/>
        </View>
    )
}

export default AddRecord