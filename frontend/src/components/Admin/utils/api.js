import axios from "axios";

export const fetchDataFromApi = async (url) => {
    try {
        const { data } = await axios.get(
            "http://localhost:8080" + url
        );
        return data;
    } catch (err) {
        console.log(err);
        return err;
    }
};