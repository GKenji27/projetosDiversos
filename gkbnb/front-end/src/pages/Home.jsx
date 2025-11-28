import React from 'react'
import Item from '../components/Item'

const Home = () => {
  return (
    <section>
        <div className='grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-6 px-8 py-8 max-w-7xl mx-auto'>
          <Item/>
          <Item/>
          <Item/>
          <Item/>
          <Item/>
          <Item/>
          <Item/>
          <Item/>
        </div>
      </section>
  );
};

export default Home
