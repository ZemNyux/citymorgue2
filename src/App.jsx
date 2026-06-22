import React, { useState } from 'react';
import './App.css';

// Компонент карточки трека (Использование Props)
const TrackCard = ({ track }) => {
  // Локальный state для раскрытия деталей трека
  const [isOpen, setIsOpen] = useState(false);

  return (
      <div className="track-card" onClick={() => setIsOpen(!isOpen)}>
        <img src={track.cover} alt={track.title} className="track-cover" />
        <h3 className="track-title">{track.title}</h3>
        {isOpen ? (
            <div className="track-details">
              <p><strong>История и смысл:</strong> {track.meaning}</p>
              <p><strong>Альбом:</strong> {track.album}</p>
            </div>
        ) : (
            <p style={{ color: '#8a0303', fontSize: '0.9rem' }}>[ НАЖМИ, ЧТОБЫ УЗНАТЬ БОЛЬШЕ ]</p>
        )}
      </div>
  );
};

export default function App() {
  // Главный state для навигации
  const [activeTab, setActiveTab] = useState('bio');

  // База данных треков
  const tracksData = [
    {
      id: 1,
      title: "SHINNERS13",
      album: "CITY MORGUE VOL 1: HELL OR HIGH WATER",
      cover: "https://upload.wikimedia.org/wikipedia/en/2/23/City_Morgue_Vol_1.jpg",
      meaning: "Прорывной хит. Клип, полный оружия, наркотиков и хаоса, шокировал интернет и заблокировал их на многих платформах. Текст отражает абсолютный нигилизм и уличную жестокость."
    },
    {
      id: 2,
      title: "33rd Blakk Glass",
      album: "CITY MORGUE VOL 1: HELL OR HIGH WATER",
      cover: "https://upload.wikimedia.org/wikipedia/en/2/23/City_Morgue_Vol_1.jpg",
      meaning: "Гимн 'Wardog'. Невероятно тяжелый бас и перегруженные гитары от продюсера Thraxx. Песня о превосходстве их банды и готовности уничтожить любого конкурента."
    },
    {
      id: 3,
      title: "HURTWORLD '99",
      album: "CITY MORGUE VOL 2: AS GOOD AS DEAD",
      cover: "https://upload.wikimedia.org/wikipedia/en/f/f0/As_Good_As_Dead_City_Morgue.jpg",
      meaning: "Более мрачный и 'металлический' звук. Трек о депрессии, паранойе и жизни в мире, который постоянно причиняет боль (Hurtworld). Обложка альбома подчеркивает их хорроркор-эстетику."
    },
    {
      id: 4,
      title: "SPACE COWBOY",
      album: "CITY MORGUE VOL 3: BOTTOM OF THE BARREL",
      cover: "https://upload.wikimedia.org/wikipedia/en/8/87/City_Morgue_Vol_3_Bottom_Of_The_Barrel.jpg",
      meaning: "Демонстрация эволюции ZillaKami. Глубокий, депрессивный трек с гранж-гитарами о потере друзей и суицидальных мыслях, доказывающий, что City Morgue — это не только крик, но и боль."
    }
  ];

  return (
      <div className="app-container">
        <h1 className="glitch-title">CITY MORGUE</h1>
        <p style={{ textAlign: 'center', letterSpacing: '5px', color: '#666' }}>WARDOGS // TRAP METAL // HORRORCORE</p>

        {/* Навигация */}
        <div className="nav-menu">
          <button
              className={`nav-btn ${activeTab === 'bio' ? 'active' : ''}`}
              onClick={() => setActiveTab('bio')}
          >
            История
          </button>
          <button
              className={`nav-btn ${activeTab === 'music' ? 'active' : ''}`}
              onClick={() => setActiveTab('music')}
          >
            Мясо (Треки)
          </button>
          <button
              className={`nav-btn ${activeTab === 'split' ? 'active' : ''}`}
              onClick={() => setActiveTab('split')}
          >
            Конец Эпохи
          </button>
        </div>

        {/* Рендеринг контента на основе state */}
        <div className="content">
          {activeTab === 'bio' && (
              <section className="section bio-text">
                <h2>КАК ВСЕ НАЧИНАЛОСЬ</h2>
                <p>
                  Всё началось в мрачных подворотнях Нью-Йорка. <strong>ZillaKami</strong> (Джуниус Роджерс)
                  и <strong>SosMula</strong> (Винисиус Соса) встретились в тату-салоне. До этого Зилла работал с
                  6ix9ine, но их пути разошлись со скандалом. Объединившись с продюсером <strong>Thraxx</strong>,
                  они создали монстра по имени City Morgue.
                </p>
                <p>
                  Их первая популярность взорвалась как бомба после выхода синглов "SHINNERS13" и "33rd Blakk Glass".
                  YouTube и SoundCloud содрогнулись от невиданной ранее агрессии. Это был чистый <em>Trap Metal</em> —
                  сокрушительные 808-е басы, сэмплы из ню-метала (Slipknot, Korn) и истошный скрим.
                </p>
                <h2>О ЧЕМ ОНИ ЧИТАЮТ?</h2>
                <p>
                  Тексты City Morgue — это хорроркор во плоти. Они читают о насилии, продаже наркотиков,
                  посттравматическом синдроме, ненависти к системе и ментальных проблемах. Это саундтрек
                  для мошпита, где кровь смешивается с потом.
                </p>
              </section>
          )}

          {activeTab === 'music' && (
              <section className="section">
                <h2>АРХИВЫ МОРГА</h2>
                <p style={{marginBottom: '20px', color: '#aaa'}}>Нажмите на трек, чтобы вскрыть детали.</p>
                <div className="track-grid">
                  {tracksData.map((track) => (
                      // Передача props в компонент
                      <TrackCard key={track.id} track={track} />
                  ))}
                </div>
              </section>
          )}

          {activeTab === 'split' && (
              <section className="section split-section">
                <div className="split-content">
                  <h2 style={{color: '#fff'}}>СМЕРТЬ CITY MORGUE</h2>
                  <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto', lineHeight: '1.8' }}>
                    Ничто не длится вечно. Группа достигла своего пика, выпустив несколько успешных альбомов и
                    закрепив за собой статус королей андеграунда. Однако творческие амбиции начали тянуть
                    артистов в разные стороны.
                  </p>
                  <ul style={{ textAlign: 'left', maxWidth: '600px', margin: '20px auto', color: '#ccc', fontSize: '1.1rem' }}>
                    <li style={{marginBottom: '10px'}}>
                      <strong style={{color: '#ff0000'}}>ZillaKami</strong> ушел в более мелодичное, гранжевое звучание,
                      выпустив сольный альбом <em>"DOG BOY"</em>, вдохновленный Куртом Кобейном и Radiohead.
                    </li>
                    <li>
                      <strong style={{color: '#ff0000'}}>SosMula</strong> сфокусировался на гипер-агрессивном
                      трэпе и бразильском фанке в своих соло-проектах (например, <em>"13 SONGS 2 DIE 2"</em>).
                    </li>
                  </ul>
                  <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto' }}>
                    В 2023 году они объявили тур <strong>"My Bloody America"</strong> как свой прощальный забег.
                    Wardogs разошлись по своим путям, оставив после себя наследие, которое навсегда изменило
                    тяжелую хип-хоп сцену.
                  </p>
                </div>
              </section>
          )}
        </div>
      </div>
  );
}