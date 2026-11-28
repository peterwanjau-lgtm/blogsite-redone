import React from "react";
import Header from './Header.jsx';
import About from './About.jsx';
import ArticleList from "./ArticleList.jsx";
import blogData from "../data/blog.js";

export default function App() {
  return (
    <div className="App">
      <Header name="Peter's Blog" />
      <About image="https://via.placeholder.com/215" about="Hello My Name is Peter Waweru i am a junior software engineer, welcome to my personal blog." />
      <ArticleList posts={blogData.posts}/>
    </div>
  );
}

