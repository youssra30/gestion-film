import React, { useState } from "react";

export default function FilmsList({ films, onEdit, refresh }) {
  const [details, setDetails] = useState(null); // state pour savoir quelle ligne est ouverte
  const [search, setSearch] = useState(""); // 🔍 state recherche
  const toggleLike = (film) => {
    const updated = { ...film, like: !film.like };
    fetch(`http://localhost:8000/films/${film.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated)
    }).then(() => refresh());
  };

  const deleteFilm = (id) => {
    if (!confirm("Supprimer ce film?")) return;
    fetch(`http://localhost:8000/films/${id}`
      , { method: "DELETE" })
    .then(() => refresh());
  };

  const Details = (id) => {
    setDetails(details === id ? null : id); 
  };
  // 🔍 filter films
  const recherche = films.filter(f =>
    f.titre.toLowerCase().includes(search.toLowerCase()) ||
    f.genre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
     {/* 🔍 input recherche */}
      <input
        type="text"
        className="form-control mb-3"
        placeholder="Rechercher par titre ou genre..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

    <table className="table table-hover table-bordered align-middle text-center">
      <thead className="table-primary">
        <tr>
          <th>Titre</th>
          <th>Genre</th>
          <th>Stock</th>
          <th>Évaluation</th>
          <th>Like</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
       {recherche.length > 0 ? recherche.map(f => (
          <React.Fragment key={f.id}>
            <tr>
              <td>{f.titre}</td>
              <td><span className="badge bg-info">{f.genre}</span></td>
              <td>{f.stock}</td>
              <td>
                <i className="bi bi-star-fill text-warning me-1"></i>
                <span className="text-warning">{f.evaluation}</span>
              </td>
              <td style={{ cursor: "pointer" }} onClick={() => toggleLike(f)}>
                <i className={f.like ? "bi bi-heart-fill text-danger" : "bi bi-heart text-danger"}></i>
              </td>
              <td>
                <div className="d-flex justify-content-center align-items-center gap-2">
                  <button className="btn btn-info btn-sm" onClick={() => Details(f.id)}>
                    <i class="bi bi-info-circle-fill"></i>
                  </button>
                  <button className="btn btn-warning btn-sm" onClick={() => onEdit(f)}>
                    <i class="bi bi-pencil-square"></i>
                  </button>
                  <button className="btn btn-danger btn-sm" onClick={() => deleteFilm(f.id)}>
                    <i className="bi bi-trash"></i>
                  </button>
                </div>
              </td>
            </tr>

            {/* Row détails toggle */}
            {details === f.id && (
              <tr>
                <td colSpan="6">
                  <div className="card bg-info border border-primary text-white p-3 m-0">
                    <p><strong>Titre:</strong> {f.titre}</p>
                    <p><strong>Genre:</strong> {f.genre}</p>
                    <p><strong>Évaluation:</strong> {f.evaluation}</p>
                    <p><strong>Stock:</strong> {f.stock}</p>
                  </div>
                </td>
              </tr>
            )}
          </React.Fragment>
        )) : (
          <tr><td colSpan="6" className="text-muted">Aucun film trouvé.</td></tr>
        )}
      </tbody>
    </table>
     </>
  );
}

   