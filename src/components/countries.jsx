import React, { useEffect, useState } from "react";

const API_URL = "https://xcountries-backend.labs.crio.do/all";

const Countries = () => {
  const [countries, setCountries] = useState([]);

  useEffect(() => {
    fetch(API_URL)
      .then((response) => response.json())
      .then((data) => setCountries(data))
      .catch((error) => {
        console.error("Error fetching data: ", error);
      });
  }, []);

  return (
    <div className="countries-container">
      {countries.map((country) => (
        <div className="country-card" key={country.code}>
          <img
            src={country.flag}
            alt={`Flag of ${country.name}`}   // ✅ alt attribute (mandatory)
            className="flag"
          />
          <p>{country.name}</p>
        </div>
      ))}
    </div>
  );
};

export default Countries;
