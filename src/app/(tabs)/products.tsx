import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import { fetchProducts, Product } from '../../api/products'
import { Ionicons } from '@expo/vector-icons'
import { router } from 'expo-router'
import { PressableProps } from 'react-native/Libraries/Components/Pressable/Pressable'


const products = () => {
    const ItemClasses: PressableProps['className'] = `
        flex-row gap-2 border border-gray-200 p-2 bg-white dark:bg-black dark:shadow-lg dark:shadow-gray-800 dark:border-gray-900
    `
    const insets = useSafeAreaInsets();
    const [page, setPage] = useState(0);
    const { data, isLoading, error, isFetching } = useQuery({
        queryKey: ['products', page],
        queryFn: () => fetchProducts(20, page * 20),
        placeholderData: keepPreviousData,
    })


    const renderItem = ({ item }: { item: Product }) => (
        <Pressable onPress={() => router.push(`/product/${item.id}`)} className={ItemClasses}>
            <Image source={{ uri: item.thumbnail }} style={{ width: 50, height: 50 }} />
            <View className='flex-col gap-2'>
                <Text className='dark:text-white'>{item.title}</Text>
                <Text className='font-semibold dark:text-white'>${item.price}</Text>
            </View>
        </Pressable>
    )

    return (
        <View style={{ paddingTop: insets.top }} className="px-4 dark:bg-black">
            <View className='flex-row justify-between items-center'>
                <Text className="text-2xl font-bold dark:text-white">Products</Text>
                <View className='flex-row justify-between'>
                    <Pressable onPress={() => setPage(prev => prev > 0 ? prev - 1 : prev)} className='flex-row gap-2 items-center p-2'>
                        <Ionicons name='chevron-back' size={32} color='green' />
                    </Pressable>
                    <Pressable onPress={() => setPage(prev => prev + 1)} className='flex-row-reverse gap-2 items-center p-2'>
                        <Ionicons name='chevron-forward' size={32} color='green' />
                    </Pressable>
                </View>
            </View>
            <FlatList
                data={data?.products || []}
                className={`${isFetching ? 'opacity-50' : ''}`}
                renderItem={renderItem}
                keyExtractor={(item) => item.id.toString()}
                ListEmptyComponent={
                    <View className='h-full flex-col items-center justify-center'>
                        <Text>No products found</Text>
                    </View>
                }
                ListFooterComponent={<View className='h-24' />}
            />
        </View>
    )
}

export default products

const styles = StyleSheet.create({})