import axios from "axios";
import { useState, useEffect } from "react";


function useFetchingData(id = null) {
    const [posts, setPosts] = useState([]);
    const [isError, setIsError] = useState(null);
    const [isLoading, setIsLoading] = useState(null);
    useEffect(() => {
        const fetchingData = async () => {
            try {
                setIsError(false);
                setIsLoading(true);
                const results = await axios(`http://localhost:4000/posts${id ? `/${id}` : ""}`);
                setPosts(results.data.data);
            } catch (error) {
                setIsError(true);
            }
            finally {
                setIsLoading(false);
            }
        };
        fetchingData();
    }, []);

    return { posts, isError, isLoading };
}

export default useFetchingData;