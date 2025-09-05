import React from "react"
import banner from '../src/banner.jpeg'

function Home() {
  return (
    <div>
      <figure>
        <img src={banner} width="300" height="100" />
      </figure>
    </div>
  );
}

export default Home;