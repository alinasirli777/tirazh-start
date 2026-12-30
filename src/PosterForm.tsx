import { useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { categories, covers, type Category, type NewPoster } from './types';
import { Back, Icon } from './Ui';

type Props = { onAdd: (poster: NewPoster) => void };

export function PosterForm({ onAdd }: Props) {
  // TODO 6. Добавьте состояние четырёх полей. Замените константу image на состояние.
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState<Category>(categories[0]);
  const [image, setImage] = useState(covers[0]);
  const [submitted, setSubmitted] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);
  const priceRef = useRef<HTMLInputElement>(null);

  const trimmedTitle = title.trim();
  const numericPrice = Number(price);

  const titleError = trimmedTitle.length < 2 ? "Введите минимум 2 символа" : "";
  const priceError = 
    !Number.isFinite(numericPrice) || numericPrice <= 0
    ? "Введите положительную цену"
    : "";

  const showTitleError = submitted && Boolean(titleError);
  const showPriceError = submitted && Boolean(priceError);

  // TODO 7. Ссылки на два поля, флаг отправки и проверки.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);

    if (titleError) {
      titleRef.current?.focus();
      return;
    }

    if (priceError) {
      priceRef.current?.focus();
      return;
    }

    onAdd({
      title: trimmedTitle,
      category,
      price: numericPrice,
      image,
  });
    // TODO 7. Ошибки и фокус или вызов onAdd.
  }

  return (
    <>
      <Back />
      <div className="split">
        <div className="stage"><img src={image} alt="Предпросмотр постера" /></div>
        <form noValidate onSubmit={handleSubmit}>
          <h1>Новый постер</h1>
          <label>Название
            <input ref={titleRef} aria-invalid={showTitleError} placeholder="Например, Восход" value={title} onChange={(event) => setTitle(event.target.value)}/>
            {showTitleError && <small role="alert">{titleError}</small>}
          </label>
          <div className="fields">
            <label>Категория
              <select value={category} onChange={(event) => setCategory(event.target.value as Category)}>
                {categories.map(item => <option key={item}>{item}</option>)}
              </select>
            </label>
            <label>Цена, ₼
              <input ref={priceRef} aria-invalid={showPriceError} type="number" step="any" placeholder="35" value={price} onChange={(event) => setPrice(event.target.value)}/>
              {showPriceError && <small role="alert">{priceError}</small>}
            </label>
          </div>
          <fieldset>
            <legend>Иллюстрация</legend>
            <div className="covers">
              {covers.map((cover, index) => (
                <button key={cover} type="button" aria-pressed={image === cover}
                  aria-label={'Иллюстрация ' + (index + 1)} onClick={() => setImage(cover)}>
                  <img src={cover} alt="" />
                </button>
              ))}
            </div>
          </fieldset>
          <div className="actions">
            <button className="button" type="submit"><Icon name="plus" />Добавить постер</button>
            <Link to="/">Отмена</Link>
          </div>
        </form>
      </div>
    </>
  );
}
