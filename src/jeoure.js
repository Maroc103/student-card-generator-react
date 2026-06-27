import React, { useState } from "react";

function Recherche() {
  const listEtudi = [
    {
      nom: "Bounou",
      prenom: "Yassine",
      poste: "GARDIEN",
      photo: "photo6.jfif",
    },
    {
      nom: "Hakimi",
      prenom: " Achraf ",
      poste: "DÉFENSEUR",
      photo: "photo3.jfif",
    },
    {
      nom: "Romain ",
      prenom: "Saïss",
      poste: "DÉFENSEUR",
      photo: "photo1.jfif",
    },
    {
      nom: "Amrabat",
      prenom: "Sofyan ",
      poste: "MILIEU",
      photo: "photo5.jfif",
    },
    { nom: "Ziyech", prenom: "Hakim  ", poste: "MILIEU", photo: "photo2.jfif" },
    {
      nom: "Boufal",
      prenom: "Sofiane  ",
      poste: "ATTAQUANT",
      photo: "photo4.jfif",
    },
  ];
  const [list, setList] = useState(listEtudi);
  const [nomE, setNomE] = useState("");
  const [preE, setPreE] = useState("");
  const [villeE, setVilleE] = useState("");
  const [photoE, setPhotoE] = useState("");

  const AjouerClient = (e) => {
    e.preventDefault();

    /*const tEtud2=[...listEtudi,{nom:nomE,prenom:preE,ville:villeE,photo:photoE}]
    setList(tEtud2)*/
    list.splice(1, 0, {
      nom: nomE,
      prenom: preE,
      ville: villeE,
      photo: photoE,
    });
    setNomE("");
    setPreE("");
    setVilleE("");
  };

  const Rechercher = (e) => {
    if (e.target.value === "") {
      setList(listEtudi);
      return;
    }
    const ListRech = listEtudi.filter(
      (etud) =>
        etud.nom.toLowerCase().search(e.target.value.toLowerCase()) !== -1
    );
    setList(ListRech);
  };
  return (
    <div className="app">
      <div>
        <form onSubmit={AjouerClient}>
          <h1> Equipe de Foot Maroc 2022/2023 - Ajouter des Joueurs </h1>
          <pre>
            Nom Joueur :{" "}
            <input
              type="Text"
              value={nomE}
              onChange={(e) => {
                setNomE(e.target.value);
              }}
            ></input>
            <br></br>
          </pre>
          <pre>
            Prénom Joueur :{" "}
            <input
              type="Text"
              value={preE}
              onChange={(e) => {
                setPreE(e.target.value);
              }}
            ></input>
          </pre>
          <pre>
            poste Joueur :<br></br> <br></br> GARDIEN
            <input
              type="radio"
              onChange={(e) => {
                setVilleE(e.target.value);
              }}
            ></input>{" "}
            DÉFENSEUR
            <input
              type="radio"
              onChange={(e) => {
                setVilleE(e.target.value);
              }}
            ></input>{" "}
            MILIEU
            <input
              type="radio"
              onChange={(e) => {
                setVilleE(e.target.value);
              }}
            ></input>{" "}
            ATTAQUANT
            <input
              type="radio"
              onChange={(e) => {
                setVilleE(e.target.value);
              }}
            ></input>
          </pre>
          <br></br>

          <pre>
            Photo :{" "}
            <input
              type="file"
              value={photoE}
              onChange={(e) => {
                setPhotoE(e.target.value);
              }}
            ></input>
          </pre>
          <br></br>
          <br></br>
          <input type="submit" value="Ajouter Client"></input>
        </form>
      </div>
      <br></br>
      <br></br>
      <div>
        Rechercher : <input type="text" onChange={Rechercher}></input>
      </div>
      {list.map((etud) => (
        <div>{etud.nom}</div>
      ))}

      <main className="container">
        <h1>Composition Equipe de Foot Maroc 2022/2023 - Liste des Joueurs</h1>
        <center>
          <img className="" height={80} width="80px" src="images.jfif" alt="" />
        </center>
        <div className="row mb-2">
          {list.map((etud) => (
            <div className="col">
              <div className="">
                <img
                  className=""
                  height={180}
                  width="180px"
                  src={etud.photo}
                  alt=""
                />
                <div className="card-body">
                  <p className="card-title"></p>

                  <p className="card-text">{etud.nom + "    " + etud.prenom}</p>
                  <p className="card-text">{etud.Ville}</p>
                  <p className="card-text">{etud.poste}</p>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-secondary"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
export default Recherche;
