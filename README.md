# Redux інтеграція в React-проект


## Технології

React (функціональні компоненти, хуки)

Redux Toolkit (створення слайсів і стору)

React Redux (Provider, useDispatch, useSelector)




## Реалізовані компоненти

ControlledForm.jsx

Раніше використовував локальний стан useState.

Тепер значення інпута (name) зберігається у Redux store.

Оновлення відбувається через dispatch(setName(value)).

UncontrolledForm.jsx

Раніше значення бралося через useRef і виводилось в alert.

Тепер значення з інпута передається у Redux store через dispatch(setInput(value)).

Збережене значення відображається у компоненті через useSelector.

Users.jsx

Компонент залишився для демонстрації асинхронного завантаження даних (fetch з API).

Він показує, що Redux інтегровано без порушення іншої функціональності додатку.

### Публікація

- **Vercel:** [Перейти на сайт](https://home-work-44-plum.vercel.app/)
  
