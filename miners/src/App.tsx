import React from 'react';
import logo from './logo.svg';
import './App.css';
import Login from './page/Login';
import Signup from './page/Signup'
import AppBar from './components/Tobar';
import Sidebar from './components/Sidebar';
// import Magor from './page/Magor'
import Claim from "./page/Claim"
import Layout from './layout/Layout'
// import Layout0 from './layout/Layout0';
import Voting from './page/Voting';
import { useRoutes, Navigate } from 'react-router-dom';

function App() {
  return useRoutes([
    // Auth

    {
      path: '/',
      // element:<Login />,
      children: [
        {
          path: 'login',
          element: 
            <Login />
          ,
        },
        {
          path: 'register',
          element: 
            <Signup />
          ,
        },
      ],
    },

    {
      path: '/dashboard',
      element:<Layout />,
      children: [
        { path: "claim", element: <Claim /> }, // 👈 Claim will show inside Layout
        { path: "voting", element: <Voting /> }, // 👈 Claim will show inside Layout
      ]
    },
  ]);
}

export default App;
