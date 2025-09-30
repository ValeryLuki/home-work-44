import { useSelector, useDispatch } from "react-redux";
import { setName } from "../store/formSlice";
import "./styles.css";

function ControlledForm() {
  const name = useSelector((state) => state.form.name);
  const dispatch = useDispatch();

  return (
    <div>
      <h3>Controlled (Redux)</h3>
      <input
        type="text"
        value={name}
        onChange={(e) => dispatch(setName(e.target.value))}
        placeholder="Введіть ім'я"
      />
      <p>Ти ввів: {name}</p>
    </div>
  );
}

export default ControlledForm;
