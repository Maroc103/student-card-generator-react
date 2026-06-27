import React, { useState } from "react";

function Student() {
  const [nom, setNom] = useState();
  const [prenom1,setPrenom]=useState()
  const [vill, SetVill] = useState();
  const [photo1,setPhoto]=useState()
  const [search,setSearch]=useState()
  const [client, setClient] = useState({
    clients: [
      {
        name: "anas",
        prenom:"hass",
        ville: "casa",
        photo:"saads.jpg"
      },
      {
        // ------------
        // ------------
        name: "hassan",
        prenom:"hamd",
        ville: "casa",
        photo:"ssdffs.jpg"
      },
    ],
  });
  const shou = (e) => {
    let voit = client.clients;
    voit.push({
      name: nom,
      prenom:prenom1,
      ville: vill,
      photo:photo1
    });
    setClient({
      clients: voit,
    });
  };
  const Rechercher = (e) => {
    if (e.target.value === "") {
      setClient(client);
      return;
    }
    const ListRech = client.clients.filter(
      (etud) =>
        etud.nom.toLowerCase().search(e.target.value.toLowerCase()) !== -1
    );
    setClient(ListRech);
  };
  // -------------
  const handledelete = (id) => {
    let delet = client.clients.filter((s) => {
      return s.name !== id;
    });
    setClient(delet)
  }
  return (
    <div>
      <form>
        <label>Nom:</label>
        <input
          onChange={(e) => {
            setNom(e.target.value);
          }}
          type="text"
        />
        <br />
        <label>Prenom:</label>
        <input
          onChange={(e) => {
            setPrenom(e.target.value);
          }}
          type="text"
        />
        <br />
        <label>Ville:</label>
        <select
          onChange={(e) => {
            SetVill(e.target.value);
          }}
        >
          <option value="fes">Fes</option>
          <option value="casa">casa</option>
          <option value="oued-zem">oued-zem</option>
        </select>
        <br />
        <label>Photo:</label>
        <input
          type="file"
          onChange={(e) => {
            setPhoto(e.target.value);
          }}
        />
      </form>
      <button onClick={shou}>Add Client</button>
      <br />
      <br />
      <label>Recherche:</label>
      <input type="text" onChange={Rechercher} />

      <h1>List d'utudient</h1>
      <div className="container">
        {client.clients.map((c) => {
          return (
            <div className="card">
              <img src={c.photo} />
              <h3>{c.name} </h3>
              <p>{c.prenom} </p>
              <p>{c.ville} </p>
              <p>{c.photo} </p>
              <button onClick={() => handledelete(c.name)}>supprimer</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Student;
