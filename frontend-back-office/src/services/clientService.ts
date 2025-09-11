import axios from "axios";

const API_BASE_URL = "/api/clients";

export interface ClientData {
  nom: string;
  email: string;
  telephone: string;
  notes?: string;
}

export const fetchClients = async () => {
  try {
    const response = await axios.get(API_BASE_URL);
    // The backend returns data wrapped in an envelope: { data: [...], message: "..." }
    return response.data.data || [];
  } catch (error) {
    console.error("Failed to fetch clients", error);
    throw error;
  }
};

export const createClient = async (clientData: ClientData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/create`, clientData);
    return response.data;
  } catch (error) {
    console.error("Failed to create client", error);
    throw error;
  }
};

export const updateClient = async (clientId: string, clientData: ClientData) => {
  try {
    const response = await axios.put(`${API_BASE_URL}/${clientId}`, clientData);
    return response.data;
  } catch (error) {
    console.error("Failed to update client", error);
    throw error;
  }
};

// Additional client-related API calls can be added here
