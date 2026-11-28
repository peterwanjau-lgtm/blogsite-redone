import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './components/App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// function Header() {
//   return (
//     <header>
//       <h1>My Personal Blog</h1>
//     </header>
//   )
// }

// import React from "react";

// function About({ image = "https://via.placeholder.com/215", about }) {
//   return (
//     <aside>
//       <img src={image} alt="blog logo" />
//       <p>{about}</p>
//     </aside>
//   );
// }

// export default About;

// import React from "react";

// function Article({ title, date = "January 1, 1970", preview }) {
//   return (
//     <article>
//       <h3>{title}</h3>
//       <small>{date}</small>
//       <p>{preview}</p>
//     </article>
//   );
// }

// export default Article;

// import React from "react";
// import Article from "./Article";

// function ArticleList({ posts }) {
//   return (
//     <main>
//       {posts.map((post) => (
//         <Article
//           key={post.id}
//           title={post.title}
//           date={post.date}
//           preview={post.preview}
//         />
//       ))}
//     </main>
//   );
// }

// export default ArticleList;

// 