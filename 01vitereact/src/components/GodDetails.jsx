const TopSeries = ({ data }) => {
 
  return (
    <ul>
      {data.map((god, index) => (
        
        <li key={index}>
          <div>
            <img 
              src={god.img_url} 
              alt={god.name} 
              width="40%" 
              height="40%" 
            />
          </div>
          <h2>Name: {god.name}</h2>
          <h3>Rating: {god.rating}</h3>
          <p>Summary: {god.description}</p>
          <p>Genre: {god.genre}</p>
          <p>Cast: {god.cast}</p>
          <a href={god.watch_url} target="_blank" rel="noreferrer">
            <button>Watch Now</button>
          </a>
        </li>
      ))}
    </ul>
  );
};

export default TopSeries;

export const Header = () => {
  return (
    <h1>First react Project </h1>
  );
};
