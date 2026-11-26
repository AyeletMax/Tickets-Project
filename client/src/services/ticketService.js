
import axios from "axios";

const API_URL = "https://localhost:7212/api/Tickets";

export const getTickets = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

export const createTicket = async (ticket) => {
    const response = await axios.post(API_URL, ticket);
    return response.data;
};

export const updateTicketStatus = async (id, status) => {
    await axios.patch(`${API_URL}/${id}/status`, { status });
};

export const deleteTicket = async (id) => {
    await axios.delete(`${API_URL}/${id}`);
};
