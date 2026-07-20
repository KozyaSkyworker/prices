import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from "react";
import { FlatList, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import AddCategory from "@/components/AddCategory/AddCategory";
import AddRecord from "@/components/AddRecord/AddRecord";
import CategoryItem from "@/components/CategoryItem/CategoryItem";
import RecordItem from '@/components/RecordItem/RecordItem';
import styles from './styles';
import { IItem, TCategories } from './types';

export default function App() {
    const [data, setData] = useState<IItem[]>([])
    const [categories, setCategories] = useState<TCategories>([]);
    const [currentCategory, setCurrentCategory] = useState<string | undefined>(undefined);

    useEffect(() => {

        const getData = async () => {
            const data = await AsyncStorage.getItem('data');
            const parsed = data ? JSON.parse(data) : [] as IItem[];
            setData(parsed);
            if (parsed.length) {
                setCurrentCategory(parsed[0].category);
            }
        }

        const getCategories = async () => {
            const categories = await AsyncStorage.getItem('categories');
            const parsed = categories ? JSON.parse(categories) : [] as TCategories;
            setCategories(parsed);
        }

        getData()
        getCategories()
    }, [])

    useEffect(()=> {
        AsyncStorage.setItem('categories', JSON.stringify(categories));
    }, [categories])

    useEffect(()=> {
        AsyncStorage.setItem('data', JSON.stringify(data));
    }, [data])

    const handleSelectCategory = (category: string) => {
        setCurrentCategory(category);
    }

    const handleDelete = (category: string) => {
        setCategories(prev => prev.filter(cat => cat !== category));
        setCurrentCategory(undefined);
    }

    const handleDeleteRecord = (shop: string) => {
        setData(prev => {
            const category = prev.find(item => item.category === currentCategory);
            if (category) {
                category.shops = category.shops.filter(itm => itm.name !== shop);
            } 
            return [...prev];
        })
    }

    const createCategory = (category: string) => {
        if (categories.includes(category)) {
            alert('Такая категория уже есть')
            return
        }
        setCategories(prev => [...prev, category]);
        setData(prev => [...prev, {category, shops: []}]);
        setCurrentCategory(category);
    }

    const createRecord = (shop: string, price: number) => {
        setData(prev => {
            const category = prev.find(item => item.category === currentCategory);
            if (category) {
                if (!category.shops.find(itm => itm.name === shop)) {
                    category.shops.push({name: shop, price});
                } else {
                    category.shops = [{name: shop, price}]
                }
            } 

            return [...prev];
        })
    }

    return (
        <SafeAreaView>
            <ScrollView  contentContainerStyle={{rowGap: 13, paddingInline: 13}} >
                <Text>Hi there</Text>
                <AddCategory createCategory={createCategory} />
                {categories.length > 0 
                    ?   <View style={styles.categories}>
                            {categories.map((category) => (
                                <CategoryItem 
                                    key={category} 
                                    onPress={()=>handleSelectCategory(category)}
                                    handleDelete={() => handleDelete(category)}
                                    category={category}
                                />
                            ))}
                        </View>
                    :  <Text>Нет категорий</Text>}
                {
                    currentCategory && 
                    <>
                        <Text>{currentCategory}</Text>
                        <AddRecord createCategory={createRecord}/>
                        <View>
                            <FlatList
                                data={data.find(item => item.category === currentCategory)?.shops.sort((a, b) => a.price - b.price) || []}
                                renderItem={({item}) => (
                                    <RecordItem key={item.name} {...item} handleDelete={() => handleDeleteRecord(item.name)}/>
                                )}
                                contentContainerStyle={{rowGap: 5}}
                                scrollEnabled={false}
                                keyExtractor={(item) => item.name}
                            />
                        </View>
                    </>
                        
                }
            </ScrollView>
        </SafeAreaView>
    );
}
