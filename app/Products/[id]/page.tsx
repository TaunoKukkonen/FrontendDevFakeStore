"use client";
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import styles from "./page.module.css"

type Item = {
    id: number;
    image: string;
    title: string;
    price: string;
    description: string;
    rating: {
        count: number;
        rate: string;
    };
};

export default function ProductPage() {
    const [item, setItem] = useState<Item | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const pathname = usePathname()
    const productId = pathname.split("/").pop()
    useEffect(() => {
        const fetchItem = async () => {
            try {
                const response = await fetch(`https://fakestoreapi.com/products/${productId}`);
                const data: Item = await response.json();
                console.log(data)
                setItem(data);
                setLoading(false);
            } catch (e) {
                console.log(e instanceof Error ? e.message : 'An error occurred');
                setLoading(false);
            }
        };
        fetchItem();
    },);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!item) {
        return <div>Product not found</div>;
    }

    return (
         <div className={styles.productcontainer}>
            <img className={styles.productimage} src={item.image} alt={item.title} />
            <div className={styles.productdetails}>
                <h1 className={styles.producttitle}>{item.title}</h1>
                <p className={styles.productprice}>{item.price}€</p>
                <p className={styles.productdescription}>{item.description}</p>
                <p className={styles.productrating}>
                    Rating: {item.rating.rate} ({item.rating.count} reviews)
                </p>
            </div>
        </div>
    );
}
