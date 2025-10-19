import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { getAnimals } from "../api/api";

const Vista = () => {
  const id = useParams().id;
  const { state } = useLocation();
  const [animal, setAnimal] = useState(state ? state.animal : null);

  const fetchAnimals = async () => {
    const res = await getAnimals();
    res.find((animal) => animal.id === id);
    setAnimal(res);
    return res;
  };

  useEffect(() => {
    if (!state) {
      fetchAnimals();
    }
  }, []);

  return (
    <>
      <div className="max-w-250 px-10  items-center flex flex-col gap-3 justify-center">
        <h1 className="font-semibold ">{animal.name}</h1>
        <div className="flex flex-wrap bg-blue-100 p-4 md:p-14 rounded-xl justify-center gap-4">
          <div className=" flex flex-col justify-self-center items-center">
            <img
              src={animal.images && animal.images[0]}
              alt={animal.name}
              className="object-contain"
            />
            <div className="w-fit p-4">
              <div className="flex">
                <p className="font-semibold px-2">Ubicación: </p>
                <p>{animal.location}</p>
              </div>
              <div className="flex ">
                <p className="font-semibold px-2">Género: </p>
                <p>{animal.gender}</p>
              </div>
            </div>
          </div>

          <div className="px-4 md:px-14 flex-1 gap-2 flex flex-col">
            <p className="font-semibold">Descripción:</p>
            <p>{animal.description}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Vista;
