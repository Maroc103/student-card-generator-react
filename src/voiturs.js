import React, { useState } from "react";

function Voiture() {
  const [id1, setId] = useState();
  const [marque1, setMarque] = useState();
  const [voiture, setVoiture] = useState({
    voitures:[
    { id: "1", marque: "bmw" },
    { id: "2", marque: "volvo" },
  ]});
  const handleadd=(e)=>{
    let voit=voiture.voitures
    voit.push({ id: id1, marque: marque1 });
    setVoiture({
        voitures:voit
    })

  }
  return (
    <div>
      <input
        onChange={(e) => {
          setId(e.target.value);
        }}
        type="text"
        placeholder="id"
      />
      <input
        onChange={(e) => {
          setMarque(e.target.value);
        }}
        type="text"
        placeholder="marque"
      />
      <button onClick={handleadd}>Ajouter voiture</button>
      <div>
        {" "}
        {voiture.voitures.map((v) => {
          return (
            <p>
              {v.id} {v.marque}
            </p>
          );
        })}{" "}
      </div>
    </div>
  );
}

export default Voiture;
