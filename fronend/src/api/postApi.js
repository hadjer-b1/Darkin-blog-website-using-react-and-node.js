import axios from "axios";

const API_URL = `${process.env.REACT_APP_API_URL}/posts`;

const getPosts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

const getPostById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

const createPost = async (postData, token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.post(API_URL, postData, config);
  return response.data;
};

const updatePost = async (id, postData, token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.put(`${API_URL}/${id}`, postData, config);
  return response.data;
};

const deletePost = async (id, token) => {
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  };
  const response = await axios.delete(`${API_URL}/${id}`, config);
  return response.data;
};

export { getPosts, getPostById, createPost, updatePost, deletePost };
