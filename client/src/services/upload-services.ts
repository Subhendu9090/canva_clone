import { fetchWithAuth } from "./base-service";

export const uploadFile = (data: any, token: string) => {
  return fetchWithAuth(`/v1/media/upload`, {
    method: "POST",
    token: token,
    body: data,
  });
};

export const getAllImages = ( token: string) => {
  return fetchWithAuth(`/v1/media/get`, {
    method: "GET",
    token: token,
  });
};

export const generateImageFromAi = (prompt:string, token: string) => {
  return fetchWithAuth(`/v1/media/ai-image-generate`, {
    method: "POST",
    token: token,
    body:{
      prompt
    }
  });
};
