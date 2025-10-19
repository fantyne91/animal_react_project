import React from 'react'
import { useNavigate } from 'react-router-dom';

const AnimalCard = ({ animal }) => {
  const navigate = useNavigate();

  const handleOnclick = () => {
   navigate(`/vista/${animal.id}`, {state: { animal }});
 }
  return (
    
    <div onClick = {handleOnclick} className="w-40 cursor-pointer border border-gray-300 rounded-xl justify-center">
      <img
        src={animal.images[0]}
        alt={animal?.name}
        className="w-full h-40 object-cover rounded-t-xl"
      />
      <div className="px-4 py-1 font-semibold items-center">
        <p>{animal?.name.toUpperCase()}</p>
        <p>{animal.location}</p>
      </div>
    </div>
  );
}

export default AnimalCard