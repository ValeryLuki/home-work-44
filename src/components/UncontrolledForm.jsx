import { useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setInput } from "../store/formSlice";
import "./styles.css";

function UncontrolledForm() {
  const inputRef = useRef();
  const dispatch = useDispatch();
  const inputValue = useSelector((state) => state.form.input);

  const handleClick = () => {
    dispatch(setInput(inputRef.current.value));
  };

  return (
    <div>
      <h3>Uncontrolled (Redux)</h3>
      <input type="text" ref={inputRef} placeholder="Введіть щось" />
      <button onClick={handleClick}>Зберегти у Redux</button>
      <p>Збережене значення: {inputValue}</p>
    </div>
  );
}

export default UncontrolledForm;
