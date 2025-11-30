import axios from "axios";

const API_URL = import.meta.env.BASE_API_URL;

export const getAllPatientsKeys = async () => {
  const { data: keys } = await axios.get(`${API_URL}/patients-keys`);

  const enrichedKeys = await Promise.all(
    keys.data.map(async (key: any) => {
      const { data: images } = await axios.get(`${API_URL}/images/key/${key.key_id}`);
      const image_count = images.data.length;
      const last_upload = images.data.length
        ? images.data[0].upload_date 
        : null;

      return {
        ...key,
        image_count,
        last_upload,
      };
    })
  );

  return enrichedKeys;
};
