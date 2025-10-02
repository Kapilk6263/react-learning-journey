import TopSeries, { Header } from "./components/GodDetails";
import seriesData from "./api/seriesData.json";

export const App = () => {
  return (
    <>
      <Header />
      <TopSeries data={seriesData} />
      
    </>
  );
};

export default App;
