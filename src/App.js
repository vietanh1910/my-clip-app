import React from "react";
import Header from "./components/Header";
import ClipList from "./components/ClipList";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <Header />
      <ClipList />
      <Footer />
    </div>
  );
}

export default App;
