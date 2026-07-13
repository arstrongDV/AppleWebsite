import React from 'react'

const Hero = () => {
  return (
    <section id='hero'>
      <div>
        <h1>MacBook Pro</h1>
        <img src={`${import.meta.env.BASE_URL}title.png`} alt='MacBook Title' />
      </div>

      <video src={`${import.meta.env.BASE_URL}videos/hero.mp4`} autoPlay muted playsInline />

      <button>Buy</button>
      <p>From $1599 or $133/mo for 12 months</p>
    </section>
  )
}

export default Hero
