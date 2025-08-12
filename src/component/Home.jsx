import React, { useState, useEffect } from 'react';
import { getHomePage, getLoginPage } from '../services/service';

import bg3 from '../assets/images/bg3.jpg';
import bg6 from '../assets/images/bg6.webp';
import bg7 from '../assets/images/bg7.jpg';
import library4 from '../assets/images/library4.webp';
import apj from '../assets/images/apj.webp';
import master from '../assets/images/master.jpg';
import nature from '../assets/images/nature.webp';
import think from '../assets/images/think.jpg';
import dream from '../assets/images/dream.webp';
import cupple from '../assets/images/cupple.webp';

const images = [bg3, bg6, bg7, library4];

const books = [
  {
    title: 'A.P.J. Abdul Kalam',
    subtitle: 'A Life',
    author: 'Arun Tiwari',
    img: apj,
    quote: 'Quote:You Have to dream before your dreams come true A.P.J KALAM.'
  },
  {
    title: 'Think and Grow Rich',
    author: 'Napoleon Hill',
    img: think,
    quote: 'The Power Of Thoughts:Importance of having clear and positive mindset.'
  },
  {
    title: 'Stop Dreaming and Start Doing',
    author: 'Daniel Stane',
    img: dream,
    quote: 'Clarity Of Purpose : Define Your Goal Clearly And Specifically.'
  },
  {
    title: 'Master Your Emotions',
    author: 'Thibaut Meurisse',
    img: master,
    quote: 'Emotional Awareness: Recognize And Understand Your Emotions To Better Manage Them.'
  },
  {
    title: 'The Naturalist',
    author: 'Alissa York',
    img: nature,
    quote: 'Nature Connection: Importance Of Connecting With nature For Personal And Self-sufficiency.'
  },
  {
    title: 'Stay With Me',
    author: 'Kreia Mae Fyns',
    img: cupple,
    quote: 'Complex Family Dynamics: , highlighting the tensions and bonds between parents and children.'
  },
];

const Home = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % images.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    getHomePage().then(res => {
      console.log(res.data); // handle home page data
    });

    getLoginPage().then(res => {
      console.log(res.data); // handle login page data
    });
  }, []);

  return (
    <div>
      {/* Hero Section */}
      <div
        style={{
          minHeight: '80vh',
          width: '100%',
          backgroundImage: `url(${images[index]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          transition: 'background-image 0.7s ease-in-out',
        }}
      >
        <div
          style={{
            background: 'rgba(40, 40, 40, 0.35)',
            borderRadius: '20px',
            padding: '48px 64px',
            textAlign: 'center',
            boxShadow: '0 4px 32px rgba(0,0,0,0.15)',
            color: 'white',
            maxWidth: 600,
            width: '100%',
          }}
        >
          <button
            style={{
              background: 'transparent',
              color: 'white',
              border: '2px solid white',
              borderRadius: '6px',
              padding: '10px 28px',
              fontSize: '18px',
              fontWeight: 500,
              marginBottom: '24px',
              cursor: 'pointer',
              transition: 'background 0.2s, color 0.2s',
            }}
            onMouseOver={e => {
              e.target.style.background = '#ffc107';
              e.target.style.color = '#222';
            }}
            onMouseOut={e => {
              e.target.style.background = 'transparent';
              e.target.style.color = 'white';
            }}
          >
            Get Started
          </button>
          <div style={{ fontSize: '1.2rem', fontWeight: 500, marginTop: 0 }}>
            <span style={{ fontStyle: 'italic', fontWeight: 600 }}>
              "Read, explore, manage. Your library, your way."
            </span>
          </div>
        </div>
      </div>

      {/* Book Collection Section */}
      <div style={{ maxWidth: 1900, margin: '0 auto', padding: '48px 16px 32px 16px' }}>
        <h2 style={{ fontWeight: 700, fontSize: '2.5rem', textAlign: 'center', marginBottom: 8 }}>
          Popular among our collections
        </h2>
        <p style={{ textAlign: 'center', color: '#555', fontSize: '1.1rem', marginBottom: 32 }}>
          Our library's line of collection that have been favoured by our users were shown here. Look for them. Borrow them. Hope you also like them
        </p>
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: 24,
          justifyContent: 'center',
        }}>
          {books.map((book, i) => (
            <div key={i} style={{
              background: '#fff',
              borderRadius: 12,
              boxShadow: '0 2px 12px rgba(0,0,0,0.07)',
              width: 220,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: 16,
              marginBottom: 16,
              minHeight: 420,
            }}>
              <img 
                src={book.img} 
                alt={book.title} 
                style={{ 
                  width: 160, 
                  height: 220, 
                  objectFit: 'cover', 
                  borderRadius: 8, 
                  marginBottom: 12, 
                  transition: 'transform 0.35s cubic-bezier(.4,2,.6,1)',
                  cursor: 'pointer',
                }}
                onMouseOver={e => e.currentTarget.style.transform = 'scale(1.13)'}
                onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
              />
              <div style={{ fontWeight: 700, fontSize: '1.1rem', textAlign: 'center', marginBottom: 2 }}>{book.title}</div>
              {book.subtitle && <div style={{ fontWeight: 500, fontSize: '1rem', textAlign: 'center', color: '#555', marginBottom: 2 }}>{book.subtitle}</div>}
              <div style={{ fontWeight: 400, fontSize: '0.95rem', color: '#888', marginBottom: 8 }}>{book.author}</div>
              <div style={{ fontSize: '0.98rem', color: '#222', textAlign: 'center' }}>{book.quote}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
