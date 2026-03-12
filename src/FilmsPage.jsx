import { useEffect, useState } from "react";
import FilmsList from "./FilmsList";
import FilmForm from "./FilmForm";

export default function FilmsPage() {
  const [films, setFilms] = useState([]);
  const [selectedFilm, setSelectedFilm] = useState(null);
  const [genreFiltre, setGenreFiltre] = useState("Tous les genres");
  const [triAsc, setTriAsc] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const filmsPerPage = 4;

  const Films = () => {
    fetch("http://localhost:8000/films")
      .then(res => res.json())
      .then(data => setFilms(data))
      .catch(err => console.log("Erreur:", err));
  };

  useEffect(() => {
    Films();
  }, []);

  const filteredFilms =
    genreFiltre === "Tous les genres"
      ? films
      : films.filter(f => f.genre === genreFiltre);

  const sortedFilms = [...filteredFilms].sort((a,b) =>
    triAsc ? a.titre.localeCompare(b.titre) : b.titre.localeCompare(a.titre)
  );

  const totalPages = Math.ceil(sortedFilms.length / filmsPerPage);
  const indexOfLast = currentPage * filmsPerPage;
  const indexOfFirst = indexOfLast - filmsPerPage;
  const filmsAffiches = sortedFilms.slice(indexOfFirst, indexOfLast);

  const toggleTri = () => setTriAsc(!triAsc);

  const editFilm = (film) => {
    setSelectedFilm(film);
    setShowForm(true);
  };

  const changePage = (page) => setCurrentPage(page);

  return (
    <div className="container-fluid mt-4">
      <div className="row">
        {/* Sidebar Genre */}
        <div className="col-md-3 mb-3">
          <div className="list-group">
            {["Tous les genres","Thriller","Comédie","Action"].map(g => (
              <button
                key={g}
                className={`list-group-item ${genreFiltre===g ? "active" : ""}`}
                onClick={() => { setGenreFiltre(g); setCurrentPage(1); }}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        {/* Main */}
        <div className="col-md-9">
          <div className="d-flex justify-content-between mb-3 align-items-center">
            <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
              {showForm ? "Fermer" : "Ajouter un film"}
            </button>

            <button className="btn btn-outline-secondary" onClick={toggleTri}>
              Trier {triAsc ? "A-Z" : "Z-A"}
            </button>
          </div>
          {showForm && (
            <FilmForm
              selectedFilm={selectedFilm}
              refresh={Films}
              clearSelected={() => setSelectedFilm(null)}
            />
          )}
           
          <FilmsList films={filmsAffiches} onEdit={editFilm} refresh={Films} />
          
          <p className="text-center mt-2">
            🎬 Affichage de {filteredFilms.length} film(s)
          </p>
          
          {/* Pagination */}
          {totalPages>1 && (
            <nav>
              <ul className="pagination justify-content-center mt-2">
                {Array.from({length: totalPages}, (_,i) => (
                  <li key={i+1} className={`page-item ${currentPage===i+1?"active":""}`}>
                    <button className="page-link" onClick={() => changePage(i+1)}>{i+1}</button>
                  </li>
                ))}
              </ul>
            </nav>
          )}

         
        </div>
      </div>
    </div>
  );
}
