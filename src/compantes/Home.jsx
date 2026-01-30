export const Home=()=>{
  return (
    <div className="container">
      <h1>Welcome to Online Service Booking Platform</h1>
      <p>This Website is used to buy books online.</p>
<hr></hr>
      <h2>Featured Books</h2>
      <div className="book-container">
        
        <div className="book-card">
          <img src="/download (1).jpg"/>
          <h3>Java Programming</h3>
          <p>₹499</p>
        </div>

        <div className="book-card">
          <img src="/download (2).jpg"/>
          <h3>C++ Programming</h3>
          <p>₹399</p>
        </div>

        <div className="book-card">
          <img src="/download (7).jpg"/>
          <h3>Python</h3>
          <p>₹399</p>
        </div>
        <div className="book-card">
          <img src="/download (5).jpg"/>
          <h3>PHP</h3>
          <p>₹499</p>
        </div>
         <div className="book-card">
          <img src="/download (6).jpg"/>
          <h3>Bussiness Analytics</h3>
          <p>₹799</p>
        </div>
         <div className="book-card">
          <img src="/download.png"/>
          <h3>R Programming</h3>
          <p>₹299</p>
        </div>
        
      </div>
      <hr></hr>
      <div >
        <h2>Why Choose Us?</h2>
        <p>
          We provide high-quality programming books at affordable prices.
          Our platform is designed for students and developers to easily
          purchase and manage books online.
        </p>
      </div>
      <hr></hr>
    </div>
  )
}
