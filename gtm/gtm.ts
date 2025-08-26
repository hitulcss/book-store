"use client"

import { AiOutlineConsoleSql } from "react-icons/ai";

// import { useEffect } from "react";

// export const pushToDataLayer = (data) => {
//     useEffect(() => {
//         console.log('line gtmm')
//         if (typeof window !== "undefined" && window.dataLayer) {
//             console.log('line gtmm 2')
//             window.dataLayer.push(data);
//         }
//     }, [data])
//     return <></>
// };
export const pushToDataLayer = (data: any) => {

    if (process.env.NODE_ENV === "production") window.dataLayer?.push(data);
};