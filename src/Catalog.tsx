import { categories, type Sort, type Filter, type Poster } from "./types";
import { Icon, Back } from "./Ui";
import { PosterCard } from "./PosterCard";

type Props = {
  posters: Poster[];
  favorites: number[];
  toggleFavorite: (id: number) => void;
  onlyFavorites: boolean;
  query: string;
  setQuery: (value: string) => void;
  category: Filter;
  setCategory: (value: Filter) => void;
  sort: Sort;
  setSort: (value: Sort) => void;
};

const filters: Filter[] = ["Все", ...categories];

export function Catalog(props: Props) {
  const { posters, favorites, toggleFavorite, onlyFavorites } = props;
  const { query, setQuery, category, setCategory, sort , setSort } = props;

  // TODO 3. Вычислите visible по поиску и категории. В шаге 4 учтите onlyFavorites.
  const normalizedQuery = query.trim().toLowerCase();
  const visible = posters.filter((poster) => {
    const matchesCategory = category === "Все" || poster.category === category;
    const matchesQuery = poster.title.toLowerCase().includes(normalizedQuery);
    const matchesFavorites = !onlyFavorites || favorites.includes(poster.id);
    return matchesCategory && matchesQuery && matchesFavorites;
  });

  const displayed = sort === 'price' ? [...visible].sort((a,b) => a.price - b.price) : visible;


  function resetFilters() {
    // TODO 3. Сбросьте запрос и категорию.
    setQuery("");
    setCategory("Все");
    setSort("default");
  }

  return (
    <>
      <h1>
        {onlyFavorites ? "Избранное" : "Каталог постеров"}
        <sup aria-live="polite">{visible.length}</sup>
      </h1>
      <div className="tools">
        {/* TODO 3. Подключите кнопки категорий, поле и крестик. */}
        <div className="filters">
          {filters.map((item) => (
            <button
              key={item}
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div className="search">
          <Icon name="search" />
          <input
            aria-label="Поиск по названию"
            placeholder="Поиск по названию"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query && (
            <button aria-label="Очистить поиск" onClick={() => setQuery("")}>
              <Icon name="clear" />
            </button>
          )}
        </div>
        <select aria-label="Сортировка" value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
          <option value="default">Исходный порядок</option>
          <option value="price">Сначала дешевле</option>
        </select>
      </div>

      {/* TODO 3–4. Различайте пустое избранное и отсутствие совпадений. */}
      {onlyFavorites && favorites.length === 0 ? (
        <section className="message">
          <p>В избранном пока пусто</p>
          <Back/>
        </section>
      ) :
      visible.length === 0 ? (
        <section className="message">
          <p>Ничего не найдено</p>
          <button className="button" onClick={resetFilters}>
            Сбросить фильтры
          </button>
        </section>
      ) : (
        <div className="grid">
          {/* TODO 2. Вместо подсказки верните через map карточки с key, poster, liked, onToggle. */}
          {displayed.map((post) => (
            <PosterCard
              key={post.id}
              poster={post}
              liked={favorites.includes(post.id)}
              onToggle={toggleFavorite}
            />
          ))}
        </div>
      )}
    </>
  );
}
