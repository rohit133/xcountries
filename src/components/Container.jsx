import Card from "./Card";
import { useEffect, useState } from "react";

export default function CardContainer() {
  const [flags, setFlags] = useState([]);
  useEffect(() => {
    const fetchFlag = async () => {
      try {
        const res = await fetch(
          "https://xcountries-backend.azurewebsites.net/all"
        );
        const data = await res.json();
        setFlags(data);
      } catch (e) {
        console.error("Error fetching data:", e);
      }
    };
    fetchFlag();
  }, []);
  return (
    <div className="container">
      {flags.map((flag) => (
        <Card name={flag.name} flag={flag.flag} alt={flag.abbr} />
      ))}
    </div>
  );
}
