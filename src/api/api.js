

export const getAnimals = async () => {
    try {
        const res = await fetch("src/api/animals.json");  
        const data = await res.json();
        console.log(data)
        return data;
    } catch (error) {
        console.error ( "error fetching animales", error)
    }
    
}

// export const getCities = async () => {
// try {
//     const res = await fetch(
//       `${BACKEND_URL}/locations/api/locations/country/205/`
//     );
//     return res.json();
// } catch (error) {
//     console.log(error)
// }
// }
