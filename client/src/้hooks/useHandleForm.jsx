import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import useFetchingData from "./useFetchingData";


function useHandleForm(id) {
    const navigate = useNavigate();
    const { posts } = useFetchingData(id);
    const [formData, setFormData] = useState({
        id: id,
        title: "",
        content: "",
    });
    useEffect(() => {
        // Only update formData if id exists (for edit mode)
        if (id && posts && posts.title) {
            setFormData({
                id: Number(id),
                title: posts.title,
                content: posts.content,
            });
        }
    }, [posts, id]);
    // handle change
    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }
    // handle submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.put(`http://localhost:4000/posts/${id}`, formData);
            console.log('Post updated successfully');
        } catch (error) {
            console.log(error);
        }
        navigate("/");
    };
    // handle delete
    const handleDelete = async (id) => {
        try {
            const response = await axios.delete(`http://localhost:4000/posts/${id}`);
            console.log('Post deleted successfully');
            // Refresh the page to update the posts list
            window.location.reload();
        } catch (error) {
            console.log(error);
        }
    };
    // handle create
    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const postData = {
                id: Math.random(), // ขอใช้ไปก่อน
                title: formData.title,
                content: formData.content
            };
            const response = await axios.post(`http://localhost:4000/posts`, postData);
            console.log('Post created successfully');
        } catch (error) {
            console.log(error);
        }
        navigate("/");
    };

    return { formData, handleChange, handleSubmit, handleDelete, handleCreate };
}

export default useHandleForm;