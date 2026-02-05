// import axios from "axios";

// const axiosApiData = axios.create({
//     baseURL: "https://dummyjson.com",
//     headers: {
//         "Content-Type": "application/json",
//     },
// });

// axiosApiData.interceptors.request.use(
//     (config) => {
//         const token = localStorage.getItem("token");

//         if (token) {
//             config.headers.Authorization = `Bearer ${token}`;
//         }

//         return config;
//     },
//     (error) => Promise.reject(error)
// );

// axiosApiData.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response && error.response.status === 401) {
//       localStorage.removeItem("token");

//       window.location.href = "/login";
//     }

//     return Promise.reject(error);
//   }
// );


// export default axiosApiData;



import axios from "axios";

const axiosApiData = axios.create({
  baseURL: "https://dummyjson.com",
});

// Attach token automatically
axiosApiData.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosApiData;
