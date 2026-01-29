"use client";
import { useEffect, useState } from 'react';
import styles from './page.module.css';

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

function Items() {
    const [items, setItems] = useState<Item[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const getItems = async () => {
        try {
            const response = await fetch('https://fakestoreapi.com/products');
            const data: Item[] = await response.json();
            if (data) {
                setItems(data);
                setLoading(false);
            }
        } catch (e) {
            console.log(e instanceof Error ? e.message : 'An error occurred');
            setLoading(false);
        }
    };

    useEffect(() => {
        getItems();
    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    return (
        <>
            {items.map((item) => (
                <div key={item.id} className={styles.productBox}>
                    <img src={item.image} alt="product image" />
                    <a href={`/Products/${item.id}`}>{item.title}</a>
                    <p>{item.price}€</p>
                    <p>{item.description}</p>
                </div>
            ))}
        </>
    );
}

export default function Home() {
    return (
        <div className={styles.productContainer}>
            <Items />
        </div>
    );
}
