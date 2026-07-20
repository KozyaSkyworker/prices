import { FC } from 'react'
import { Text, TouchableOpacity, TouchableOpacityProps, useWindowDimensions } from 'react-native'

import Button from '../Button/Button'
import styles from './styles'

interface IProps extends TouchableOpacityProps {
    category: string
    handleDelete: (category: string) => void
}

const CategoryItem: FC<IProps> = ({category, handleDelete, style, ...props}) => {
    const { width } = useWindowDimensions();
    const gap = 13;
    const itemWidth = (width - gap * 4) / 3;

    return (
        <TouchableOpacity style={[styles.categoryItem, style, {width: itemWidth, height: 77}]} {...props}>
            <Text style={{paddingBlock: 7, flexShrink: 1}}>{category}</Text>
            <Button 
               text={'x'} 
                onPress={(event) => {
                    event.stopPropagation()
                    handleDelete(category)
                }} 
                variant={'delete'}  
                 style={{height: '100%'}}
            />
        </TouchableOpacity>
    )
}
   

export default CategoryItem