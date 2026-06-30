import { auth } from "./firebase";

//const API_URL = "http://10.26.163.28:8000"; //Hofstra

//const API_URL = "http://xxx.xx.xxx.xx:8000"; //Home

const API_URL = "https://firstimageapp-1072792673811.us-east1.run.app"; //Cloud Run

async function getToken() {
  const user = auth.currentUser;
  if (!user) throw new Error("Not logged in");

  return await user.getIdToken();
}

export async function getImages() {
  const token = await getToken();

  const res = await fetch(`${API_URL}/images`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const text = await res.text();
  console.log("GET IMAGES RESPONSE:", text);

  return JSON.parse(text);
}

export async function uploadImage(uri: string) {
  const token = await getToken();

  const formData = new FormData();
  formData.append("file", {
    uri,
    name: "photo.heic",
    type: "image/heic",
  } as any);

  const res = await fetch(`${API_URL}/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  const text = await res.text();
  console.log("UPLOAD STATUS:", res.status);
  console.log("SERVER RESPONSE:", text);

  if (!res.ok) {
    throw new Error(`Upload failed: ${res.status} ${text}`);
  }

  return JSON.parse(text);
}

export async function deleteImage(id: string) {
  const token = await getToken();

  const res = await fetch(`${API_URL}/images/${id}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const text = await res.text();
  console.log("DELETE RESPONSE:", text);

  if (!res.ok) {
    throw new Error(`Delete failed: ${res.status} ${text}`);
  }

  return JSON.parse(text);
}