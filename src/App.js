import React from 'react';
import logo from './logo.svg';
import './App.css';
import ROW from './ROW';
import requests from './requests';
import Banner from './Banner';
import Nav from "./Nav"

function App() {
  return (
    <div className= "app">
      <Nav/>
      <Banner/>
      
      <ROW title= "NETFLIX ORIGINALS"
           fetchUrl={requests.fetchNetflixOriginals}
           isLargeRow
      />
      <ROW title= "Trending Now"
           fetchUrl={requests.fetchTrending}
      />
      <ROW title="Top Rated"
           fetchUrl={requests.fetchTopRatedMovies}
      />
      <ROW title="Action Movies"
           fetchUrl={requests.fetchActionMovies}
      />
      <ROW title="Comedy Movies"
           fetchUrl={requests.fetchComedyMovies}
      />
      <ROW title="Horror Movies"
           fetchUrl={requests.fetchHorrorMovies}
      />
      <ROW title="Romance Movies"
           fetchUrl={requests.fetchRomanceMovies}
      />
      <ROW title="Documentaries Movies"
           fetchUrl={requests.fetchDocumentaries}
      />
    </div>
  );
}

export default App;
