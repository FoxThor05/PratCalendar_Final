import React, { useState } from 'react';
import './ProductCard.css';
import headphonesImg from '../assets/headphones.png';

const ProductCard = ({ initialSoldOut = false }) => {
  // ============================================
  // AMPLIACIÓ 1: Gestió d'Estat amb useState
  // ============================================
  const [isSoldOut] = useState(initialSoldOut);

  // AMPLIACIÓ 1: Classe BEM amb modificador condicional
  const cardClassName = `product-card${isSoldOut ? ' product-card--sold-out' : ''}`;

  return (
    <div className={cardClassName}>
      <div className="product-card__image">
        <img
          src={headphonesImg}
          alt="Auriculars Inalàmbrics Pro"
        />
      </div>

      <div className="product-card__info">
        <h2 className="product-card__title">Auriculars Inalàmbrics Pro</h2>

        <p className="product-card__description">
          Cancel·lació de soroll avançada, 30 hores de bateria i so d'alta fidelitat.
          El disseny ergonòmic garanteix la màxima comoditat.
        </p>

        {/* ============================================
            AMPLIACIÓ 3: Secció de preus amb etiqueta OFERTA
            Mètode A: Separador amb flex-grow: 1
            ============================================ */}
        <div className="product-card__price-section">
          <span className="product-card__current-price">99,99 €</span>
          <span className="product-card__old-price">149,99 €</span>
          {/* Separador invisible que empeny l'etiqueta a la dreta */}
          <span className="product-card__price-spacer" aria-hidden="true"></span>
          <span className="product-card__discount-badge">OFERTA</span>
        </div>

        {/* AMPLIACIÓ 1: Botó deshabilitat quan isSoldOut */}
        <button
          className="product-card__btn"
          disabled={isSoldOut}
        >
          {isSoldOut ? 'Esgotat' : 'Afegir a la cistella'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
