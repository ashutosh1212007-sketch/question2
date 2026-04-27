import React, { useState, useEffect } from 'react';

function DataDisplayComponent() {
    // Initialize state: 'data' is the value, 'setData' is the function to update it
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);

    // useEffect runs after the component renders
    useEffect(() => {
        const getData = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');
                const result = await response.json();
                setData(result); // Updating state triggers a re-render
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };

        getData();
    }, []); // Empty dependency array [] means this runs only ONCE on mount

    if (loading) return <p>Loading data...</p>;

    return (
        <div>
            <h2>API Posts</h2>
            <ul>
                {data.map(post => (
                    <li key={post.id}>
                        <strong>{post.title}</strong>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default DataDisplayComponent;