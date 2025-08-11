export default function Card({ name, flag, alt }) {
  return (
    <div className="card">
      <div className="imgContainer">
        <img src={flag} alt={alt} width={"100px"} height={"100px"} />
      </div>
      <div className="name">
        <p>{name}</p>
      </div>
    </div>
  );
}
