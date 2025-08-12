import axios from 'axios';

const nodeapi='http://localhost:3000';

export const getHomePage= () => axios.get(`${nodeapi}/`);
export const getLoginPage= () => axios.get(`${nodeapi}/Login`);
export const logoutUser = () => axios.get(`${nodeapi}/logout`, { withCredentials: true });
export const addUser=(userData) => axios.post(`${nodeapi}/add-student`, userData, { withCredentials: true });
export const viewAllUsers = () => axios.get(`${nodeapi}/viewData`, { withCredentials: true });
export const deleteUser = (id) => axios.get(`${nodeapi}/deleteUser?id=${id}`, { withCredentials: true });