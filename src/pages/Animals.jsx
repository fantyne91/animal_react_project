import React, { useEffect, useState } from "react";
import AnimalCard from "../components/animalCard.jsx";
import { getAnimals } from "../api/api";

const Animals = () => {
  const [animals, setAnimals] = useState([]);
  const [findAnimals, setFindAnimals] = useState([]);

  useEffect(() => {
    const fetchAnimals = async () => {
      const data = await getAnimals();
      setAnimals(data);
      setFindAnimals(data);
    };
    fetchAnimals();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    const data = animals.filter((animal) =>
      animal.location.toLowerCase().includes(value)
    );
    setFindAnimals(data);
  };
  return (
    <div>
      <h1>Buscador de animales</h1>
      <form className="justify-self-center">
        <input
          type="text"
          placeholder="Buscar ciudad..."
          onChange={handleSearch}
          className="border border-gray-300 rounded-md px-4 py-2 w-64"
        />
      </form>
      {findAnimals && (
        <div className="flex gap-4 flex-wrap px-18 py-4">
          {findAnimals.map((animal) => (
            <AnimalCard key={animal.id} animal={animal} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Animals;
