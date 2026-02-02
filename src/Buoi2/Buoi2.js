import './Buoi2.css';

function Buoi2() {
  return (
    <div>
      <label htmlFor="name">Enter name:</label>
      <input id="name" type="text" />

      <button style={{ backgroundColor: 'blue', color: 'white' }}>
        Submit
      </button>
    </div>
  );
}

export default Buoi2;