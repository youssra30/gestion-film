import { useEffect, useState } from "react";

export default function FilmForm({ selectedFilm, refresh, clearSelected }) {
  const [titre, setTitre] = useState("");
  const [genre, setGenre] = useState("Action");
  const [stock, setStock] = useState("");
  const [evaluation, setEvaluation] = useState("");
  const [like, setLike] = useState(false);

  useEffect(() => {
    if (selectedFilm) {
      setTitre(selectedFilm.titre);
      setGenre(selectedFilm.genre);
      setStock(selectedFilm.stock);
      setEvaluation(selectedFilm.evaluation);
      setLike(selectedFilm.like);
    }
  }, [selectedFilm]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!titre || !stock || !evaluation) {
      alert("Remplir tous les champs!");
      return;
    }

    const data = { titre, genre, stock, evaluation, like };

    if (selectedFilm) {
      // PUT
      fetch(`http://localhost:8000/films/${selectedFilm.id}`,{
        method:"PUT",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify(data)
      }).then(()=>{ refresh(); clearSelected(); });
    } else {
      // POST
      fetch("http://localhost:8000/films",{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify(data)
      }).then(()=>{ refresh(); });
    }

    // reset
    setTitre(""); setGenre("Action"); setStock(""); setEvaluation(""); setLike(false);
  };

  return (
    <form className="card p-3 mb-4" onSubmit={handleSubmit}>
      <h5>{selectedFilm?"Modifier Film":"Ajouter Film"}</h5>
      <div className="row">
        <div className="col-md-4 mb-2">
          <input type="text" className="form-control" placeholder="Titre" value={titre}
           onChange={e=>setTitre(e.target.value)} />
        </div>
        <div className="col-md-3 mb-2">
          <select className="form-select" value={genre} onChange={e=>setGenre(e.target.value)}>
            <option>Action</option>
            <option>Comédie</option>
            <option>Thriller</option>
          </select>
        </div>
        <div className="col-md-2 mb-2">
          <input type="number" className="form-control" placeholder="Stock" value={stock}
           onChange={e=>setStock(e.target.value)} />
        </div>
        <div className="col-md-2 mb-2">
          <input type="number" step="0.1" className="form-control" placeholder="Évaluation" 
          value={evaluation} onChange={e=>setEvaluation(e.target.value)} />
        </div>
        <div className="col-md-1 mb-2 d-grid">
          <button type="submit" className="btn btn-success">
               {selectedFilm ? <i className="bi bi-check"></i> : <i className="bi bi-save"></i>} 
          </button>
        </div>
      </div>
    </form>
  );
}
