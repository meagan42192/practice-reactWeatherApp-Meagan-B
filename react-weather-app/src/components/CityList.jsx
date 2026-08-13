function CityList({ setSelectedCity }) {
  return (
    <div>
      <h2>Select a City</h2>

      <button onClick={() => setSelectedCity("NewYork")}>
        New York
      </button>

      <button onClick={() => setSelectedCity("London")}>
        London
      </button>

      <button onClick={() => setSelectedCity("Tokyo")}>
        Tokyo
      </button>
    </div>
  );
}

export default CityList;