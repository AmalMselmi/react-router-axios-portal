
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import RootLayout from './layouts/RootLayout';

import Accueil from './pages/Accueil';
import ArticleList from './pages/ArticleList';
import ArticleDetail from './pages/ArticleDetail';
import ArticleCreate from './pages/ArticleCreate';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      {/* 
        Using a parent route avoids copying and pasting
        the Navbar into every page.
      */}
      <Route path="/" element={<RootLayout />}>
        
        {/* Home page */}
        <Route index element={<Accueil />} />

        {/* Display all articles */}
        <Route path="articles" element={<ArticleList />} />

        {/* Display a specific article using its ID */}
        <Route path="articles/:id" element={<ArticleDetail />} />

        {/* Create a new article */}
        <Route path="nouveau" element={<ArticleCreate />} />

        {/* Page displayed when the route does not exist */}
        <Route path="*" element={<NotFound />} />

      </Route>
    </Routes>
  );
}
