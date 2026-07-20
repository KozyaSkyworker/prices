import { IShop } from "@/app/types"
import { Text, View } from "react-native"
import Button from "../Button/Button"

interface IProps extends IShop {
    handleDelete: (name: string) => void
}

const RecordItem = ({name, price, handleDelete}: IProps) => (
    <View style={{display: 'flex', flexDirection: 'row', alignItems:'center', gap: 5}}>
        <Text>{name}:</Text>
        <Text style={{fontWeight: 'bold', borderBottomWidth: 1, borderStyle: 'dashed'}}>{price}₽</Text>
        <Button text={'x'} variant={'delete'} onPress={(event) => {
            event.stopPropagation()
            handleDelete(name)
        }} />
    </View>
)

export default RecordItem