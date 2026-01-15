import { createRoot } from 'react-dom/client';
import React from 'react';
import './index.css';
import Calculator from './main/Calculator.jsx';

const root = createRoot(document.getElementById('root'));

root.render(
    <div className="calculator-wrapper">
        <h1> Calculadora </h1>
         <Calculator />
    </div>

);
