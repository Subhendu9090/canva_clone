import { useSession } from "next-auth/react";
import axios from "axios";

const API_URL = process.env.API_URL || "http://localhost:5000";

interface OptionsProps {
  method?:'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH',
  header?:any,
  body?:any,
  params?:any,
  token: string;
}

export async function fetchWithAuth(endpoint: string, options:OptionsProps) {
  try {
    console.log(options)
    const response = await axios({
      url: `${API_URL}${endpoint}`,
      method: options?.method || "GET",
      headers: {
        Authorization: `Bearer ${options.token}`,
        ...options.header,
      },
      data: options.body,
      params: options.params,
    });
    return response.data;
  } catch (error) {
    console.log("Error", error);
  }
}
