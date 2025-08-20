import { useState, type FormEvent } from "react";

export function App() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const handleSave = (e: FormEvent) => {
    e.preventDefault();

    console.log({ name, age });
  };

  return (
    <form onSubmit={handleSave}>
      <fieldset>
        <legend>Fill the form </legend>
      </fieldset>

      <label>
        <span> Name</span>
        <br />

        <input
          value={name}
          placeholder="Name"
          onChange={(e) => setName(e.target.value)}
        ></input>
      </label>
      <br />
      <br />
      <br />

      <label>
        <span> age</span>
        <br />

        <input
          value={age}
          placeholder="age"
          onChange={(e) => setAge(e.target.value)}
        ></input>
      </label>
      <button>
        <label>Submit</label>
      </button>
    </form>
  );
}

export default App;
