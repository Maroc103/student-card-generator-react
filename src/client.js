import { useState } from "react";

function Client() {
  const [clients, setClients] = useState([]);
  const [name, setName] = useState("");
  const [ville, setVille] = useState("");
  const [dtn, setDtn] = useState("");
  const [genr, setGenr] = useState("");
  const [interert, setInterert] = useState("");

  const addClient = () => {
    const newClient = {
      id: clients.length + 1,
      name,
      ville,
      dtn,
      genr,
      interert,
    };
    setClients([...clients, newClient]);
  };

  const deleteClient = (id) => {
    const newClients = clients.filter((c) => c.id !== id);
    setClients(newClients);
  };

  return (
    <div className="add">
      <form>
        <input
          placeholder="nom"
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
        />
        <br />
        <input
          placeholder="ville"
          onChange={(e) => setVille(e.target.value)}
          value={ville}
          type="text"
        />
        <br />
        <input
          placeholder="date de naissance"
          onChange={(e) => setDtn(e.target.value)}
          value={dtn}
          type="date"
        />
        <br />
        <select onChange={(e) => setGenr(e.target.value)} value={genr}>
          <option value="">genre</option>
          <option value="masculin">masculin</option>
          <option value="feminin">feminin</option>
        </select>
        <br />
        <input
          placeholder="interets"
          onChange={(e) => setInterert(e.target.value)}
          value={interert}
          type="text"
        />
        <br />
      </form>
      <button onClick={addClient}>Add Client</button>
      <div>
        <table>
          <tr>
            <th>id</th>
            <th>nom</th>
            <th>ville</th>
            <th>date de naissance</th>
            <th>genre</th>
            <th>interets</th>
          </tr>
          {clients.map((c) => {
            return (
              <tr>
                <td>{c.id} </td>
                <td>{c.name} </td>
                <td>{c.ville} </td>
                <td>{c.dtn} </td>
                <td>{c.genr} </td>
                <td>{c.interert} </td>
                <button
                  type="button"
                  onClick={() => deleteClient(c.id)}
                  className="btn btn-sm btn-outline-secondary"
                >
                  Supprimer
                </button>
              </tr>
            );
          })}
        </table>
      </div>
    </div>
  );
}

export default Client;
