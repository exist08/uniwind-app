// src/api/products.ts
import axios from 'axios'

const BASE_URL = 'https://dummyjson.com'

export interface Product {
    id: number
    title: string
    price: number
    thumbnail: string
    "description": string,
    "category": string,
    "discountPercentage": number,
    "rating": number,
    "stock": number,
    "tags": string[],
    "brand": string,
    "sku": string,
    "weight": number,
    "dimensions": {
        "width": number,
        "height": number,
        "depth": number
    },
    "warrantyInformation": string,
    "shippingInformation": string,
    "availabilityStatus": string,
    "reviews": [
        {
            "rating": number,
            "comment": string,
            "date": string,
            "reviewerName": string,
            "reviewerEmail": string
        },
        {
            "rating": number,
            "comment": string,
            "date": string,
            "reviewerName": string,
            "reviewerEmail": string
        },
        {
            "rating": number,
            "comment": string,
            "date": string,
            "reviewerName": string,
            "reviewerEmail": string
        }
    ],
    "returnPolicy": string,
    "minimumOrderQuantity": number,
    "meta": {
        "createdAt": string,
        "updatedAt": string,
        "barcode": string,
        "qrCode": string
    },
    "images": string[]
}

export interface ProductsResponse {
    products: Product[]
    total: number
    skip: number
    limit: number
}

export const fetchProducts = async (
    limit: number,
    skip: number
): Promise<ProductsResponse> => {
    const res = await axios.get(
        `${BASE_URL}/products?limit=${limit}&skip=${skip}&select=title,price,thumbnail`
    )
    return res.data
}

export const fetchProduct = async (id: string): Promise<Product> => {
    const res = await axios.get(`${BASE_URL}/products/${id}`)
    return res.data
}
