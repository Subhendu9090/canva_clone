import { fetchWithAuth } from "./base-service";

export async function getUserDesigns(token:string) {
  return fetchWithAuth("/v1/designs",{token});
}

export async function getUSerDesignById(designId: string,token:string) {
  return fetchWithAuth(`/v1/designs/${designId}`,{token});
}
export async function saveDesign(data: any,token:string, designId: string | null) {
  return fetchWithAuth(`/v1/designs`, {
    token,
    method: "POST",
    body: {
      ...data,
      designId,
    },
  });
}

export async function deleteDesign(designId: string,token:string) {
  return fetchWithAuth(`/v1/designs/${designId}`, {
    method: "DELETE",
    token
  });
}
