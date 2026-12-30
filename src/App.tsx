import { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router";
import { Header, Missing } from "./Ui";
import { Catalog } from "./Catalog";
import { Details } from "./Details";
import { PosterForm } from "./PosterForm";
import type { Poster, NewPoster, Filter, Sort } from "./types";

export function App() {
  const [posters, setPosters] = useState<Poster[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Filter>("Все");
  const navigate = useNavigate();
  const [sort, setSort] = useState<Sort>('default')

  // TODO 1. Замените заглушку на useEffect с fetch('/posters.json').
  // После ответа или ошибки завершите загрузку. Повтор запускается при изменении attempt.
  useEffect(() => {
    async function loadPosters(path: string) {
      try {
        const response = await fetch(path);
        if (!response.ok) {
          throw new Error(`${response.status}: ${response.statusText ? response.statusText : "Fetch error"}`);
        } else {
          setPosters(await response.json());
        }
      } catch (error) {
        setError(true);
      } finally {
        setLoading(false);
      }
    }
    setLoading(true);
    setError(false);
    loadPosters("/posters.json");
  }, [attempt]);

  function toggleFavorite(id: number) {
    // TODO 4. Добавьте или удалите id без изменения исходного массива.
    setFavorites(prev => prev.includes(id) ? prev.filter(favId => favId !== id) : [...prev, id]);
  }

  function addPoster(data: NewPoster) {
    // TODO 7. Новый id, вставка в начало, сброс обоих фильтров и navigate('/').
    const id = posters.length === 0 ? 1 : Math.max(...posters.map(poster => poster.id)) + 1;
    const newPoster = {...data, id: id};
    setPosters(prev => [newPoster, ...prev ]);
    setQuery("");
    setCategory("Все");
    setSort('default');
    navigate("/");
  }

  const shared = { posters, favorites, toggleFavorite };
  const filters = { query, setQuery, category, setCategory, sort, setSort };

  if (loading)
    return (
      <p className="message" role="status">
        Загружаем постеры…
      </p>
    );
  if (error)
    return (
      <section className="message" role="alert">
        <h2>Не удалось загрузить постеры</h2>
        <button className="button" onClick={() => setAttempt(attempt + 1)}>
          Повторить
        </button>
      </section>
    );

  return (
    <>
      <Header count={favorites.length} />
      <main className="wrap">
        <Routes>
          <Route
            path="/"
            element={<Catalog {...shared} {...filters} onlyFavorites={false} />}
          />
          <Route
            path="/favorites"
            element={<Catalog {...shared} {...filters} onlyFavorites />}
          />
          <Route path="/poster/:id" element={<Details {...shared} />} />
          <Route path="/new" element={<PosterForm onAdd={addPoster} />} />
          <Route path="*" element={<Missing />} />
        </Routes>
      </main>
    </>
  );
}
