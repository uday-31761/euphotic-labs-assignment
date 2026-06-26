import axios from "axios";

const BASE_URL = "http://localhost:8080/api/dishes";

export const getAllDishes = () => {
  return axios.get(BASE_URL);
};

export const toggleDishStatus = (dishId) => {
  return axios.put(`${BASE_URL}/${dishId}/toggle`);
};