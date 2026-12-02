
import { useState, useRef, useEffect } from 'react'

import {
  Play, Pause, Search, Music2, SkipBack,
  SkipForward, Volume2, Shuffle, Repeat, Disc3
} from 'lucide-react'
import './App.css'

const songs = [
  {
    id: 1,
    title: 'Canto De Luna',
    artist: 'h6itam · DYSMANE · ICEDMANE',
    cover: '/covers/canto_de_luna.jpg',
    audio: '/music/canto_de_luna.webm'
  },
  {
    id: 2,
    title: 'Envy Phonk',
    artist: 'SLXUGHTER',
    cover: '/covers/envy_phonk.jpg',
    audio: '/music/envy_phonk.mp3'
  },
  {
    id: 3,
    title: 'Funk Criminal',
    artist: 'ICEDMANE · DYSMANE',
    cover: '/covers/funk_criminal.jpg',
    audio: '/music/funk_criminal.webm'
  },
  {
    id: 4,
    title: 'Passo Bem Solto',
    artist: 'ATLXS',
    cover: '/covers/passo_bem_solto.jpg',
    audio: '/music/passo_bem_solto.mp4'
  },
  {
    id: 5,
    title: 'Funk Power',
    artist: 'yatashi · LLOYDS PH',
    cover: '/covers/funk_power.jpg',
    audio: '/music/funk_power.mp3'
  },
  {
    id: 6,
    title: 'Montagem Pegadora',
    artist: 'Rubikdice · Chilx · WAA',
    cover: '/covers/montagem_pegadora.jpg',
    audio: '/music/montagem_pegadora.mp3'
  },
  {
    id: 7,
    title: 'LUZ ROJA',
    artist: 'bxkq',
    cover: '/covers/luz_roja.jpg',
    audio: '/music/luz_roja.mp4'
  },
  {
    id: 8,
    title: 'SEM CONTROLE',
    artist: 'nightfxrce',
    cover: '/covers/sem_controle.jpg',
    audio: '/music/sem_controle.mp3'
  },
  {
    id: 9,
    title: 'NUNCA MUDA?',
    artist: 'ScytherMane',
    cover: '/covers/nunca_muda.jpg',
    audio: '/music/nunca_muda.mp4'
  },
  {
    id: 10,
    title: 'COM MEDO!',
    artist: 'Sayfalse',
    cover: '/covers/com_medo.jpg',
    audio: '/music/com_medo.mp4'
  },
  {
    id: 11,
    title: 'FUNK SIGILO (SLOWED)',
    artist: 'h6itam',
    cover: '/covers/funk_sigilo.jpg',
    audio: '/music/funk_sigilo_s.mp4'
  },
  {
    id: 12,
    title: 'FUNK SIGILO',
    artist: 'h6itam',
    cover: '/covers/funk_sigilo.jpg',
    audio: '/music/funk_sigilo.mp4'
  },
   {
    id: 13,
    title: 'SEM DEMORA',
    artist: 'DJ SAMIR',
    cover: '/covers/sem_demora.jpg',
    audio: '/music/sem_demora.mp3'
  },
  {
    id: 14,
    title: 'TUCA DONKA',
    artist: 'CURSEDEVIL',
    cover: '/covers/tuca_donka.jpg',
    audio: '/music/tuca_donka.mp4'
  },
  {
    id: 15,
    title: 'TREINAMENTO DE FORÇA',
    artist: 'EUPHXRIA',
    cover: '/covers/de_forca.jpg',
    audio: '/music/de_forca.mp4'
  },
  {
    id: 16,
    title: 'BAILA LENTO (Slowed)',
    artist: 'TheGoodVibe',
    cover: '/covers/baila_lento.jpg',
    audio: '/music/baila_lento.mp3'
  },
  {
    id: 17,
    title: 'MONTAGEM PESADELO',
    artist: 'DJ FKU - LXNGVX',
    cover: '/covers/montagem_pesadelo.jpg',
    audio: '/music/montagem_pesadelo.mp3'
  },
  {
    id: 18,
    title: 'MONTAGEM XONADA',
    artist: 'TheGoodVibe',
    cover: '/covers/montagem_xonada.jpg',
    audio: '/music/montagem_xonada.mp4'
  },
  {
    id: 19,
    title: 'MONTAGEM ALQUIMIA',
    artist: 'h6itam',
    cover: '/covers/montagem_alquimia.jpg',
    audio: '/music/montagem_alquimia.mp4'
  },
  {
    id: 20,
    title: 'NO BATIDAO',
    artist: 'MAFIA',
    cover: '/covers/no_batidao.jpg',
    audio: '/music/no_batidao.mp4'
  },
  {
    id: 21,
    title: 'MONTAGEM RUGADA',
    artist: 'Sayfalse',
    cover: '/covers/montagem_rugada.jpg',
    audio: '/music/montagem_rugada.mp3'
  },
]

function formatTime(time) {
  if (!Number.isFinite(time)) return '0:00'

  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60)

  return `${minutes}:${String(seconds).padStart(2, '0')}`
}

function App() {
  const audioRef = useRef(null)

  const [search, setSearch] = useState('')
  const [currentSong, setCurrentSong] = useState(null)
  const [playing, setPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.7)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)

  const [displayedSongs, setDisplayedSongs] = useState(songs)
  const [menuOpen, setMenuOpen] = useState(false)

  const heroGifs = [
  { src: '/covers/first.gif', duration: 5000 },
  { src: '/covers/second.gif', duration: 5000 },
  { src: '/covers/third.gif', duration: 17000 },
  ]

  const [currentGif, setCurrentGif] = useState(0)

  useEffect(() => {
  const timer = setTimeout(() => {
    setCurrentGif((previous) => (previous + 1) % heroGifs.length)
    }, heroGifs[currentGif].duration)

    return () => clearTimeout(timer)
    }, [currentGif])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = volume

    if (playing && currentSong) {
      audio.play().catch(error => {
        console.error('Audio playback failed:', error)
        setPlaying(false)
      })
    } else {
      audio.pause()
    }
  }, [playing, currentSong, volume])

  const filteredSongs = displayedSongs.filter(song =>
    song.title.toLowerCase().includes(search.toLowerCase())
  )

  function shuffleSongs() {
    const shuffled = [...displayedSongs]

    // Randomly rearrange the songs
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }

    // Make sure a new arrangement is produced
    if (
      shuffled.length > 1 &&
      shuffled.every((song, index) => song.id === displayedSongs[index].id)
    ) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]]
   }

    setDisplayedSongs(shuffled)
    setShuffle(true)
  }

  function playSong(song) {
    setCurrentSong(song)
    setPlaying(true)
  }

  function togglePlay() {
    if (!currentSong) {
      playSong(songs[0])
      return
    }

    setPlaying(previous => !previous)
  }

  function nextSong() {
    if (!currentSong) {
      playSong(songs[0])
      return
    }

    let nextIndex

    if (shuffle) {
      nextIndex = Math.floor(Math.random() * songs.length)

      while (songs[nextIndex].id === currentSong.id && songs.length > 1) {
        nextIndex = Math.floor(Math.random() * songs.length)
      }
    } else {
      const currentIndex = songs.findIndex(song => song.id === currentSong.id)
      nextIndex = (currentIndex + 1) % songs.length
    }

    playSong(songs[nextIndex])
  }

  function previousSong() {
    if (!currentSong) return

    if (currentTime > 3) {
      audioRef.current.currentTime = 0
      setCurrentTime(0)
      return
    }

    const currentIndex = songs.findIndex(song => song.id === currentSong.id)
    const previousIndex = (currentIndex - 1 + songs.length) % songs.length

    playSong(songs[previousIndex])
  }

  function handleSeek(event) {
    const time = Number(event.target.value)

    if (audioRef.current) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }

  function handleSongEnd() {
    if (repeat && audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => setPlaying(false))
    } else {
      nextSong()
    }
  }

  return (
    <div className="app">

      <audio
        ref={audioRef}
        src={currentSong?.audio || undefined}
        onTimeUpdate={() => setCurrentTime(audioRef.current.currentTime)}
        onLoadedMetadata={() => setDuration(audioRef.current.duration)}
        onEnded={handleSongEnd}
        onError={() => console.error('Could not load song:', currentSong?.audio)}
      />

      <main className="main">

        <header className="topbar">
          <div className="logo">
            <Disc3 size={30} />
            <span>ALL PHONK</span>
          </div>

          <div className="search-box">
            <Search size={18}/>
            <input
              placeholder="Search songs..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <button className="menu-button"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </header>

        <section className="hero"  style={{ '--hero-gif': `url("${heroGifs[currentGif].src}")`}}>
          <div className="hero-content">
            <span className="hero-tag">THE SOUND OF THE UNDERGROUND</span>
            <h1>ENTER THE<br/><span>PHONK</span> WORLD.</h1>
            <p>A collection of sounds. No distractions. Just music.</p>

            <button
              className="hero-button"
              onClick={() => {
                document.getElementById('collection')?.scrollIntoView({
                  behavior: 'smooth'
                })
              }}
            >
              Explore collection
            </button>
          </div>
        </section>

        <section className="music-section" id="collection">
          <div className="section-heading">
            <div>
              <span className="eyebrow">HANDPICKED SOUNDS</span>
              <h2>The Collection</h2>
            </div>

            <span className="song-count">
              {filteredSongs.length} tracks
            </span>
          </div>

          <div className="song-grid">
            {filteredSongs.map(song => (
              <div className="song-card" key={song.id}>
                <div className="cover">
                  <img src={song.cover} alt={song.title}/>

                  <button
                    className="cover-play"
                    onClick={() => {
                      if (currentSong?.id === song.id) {
                        togglePlay()
                      } else {
                        playSong(song)
                      }
                    }}
                    aria-label={`Play ${song.title}`}
                  >
                    {currentSong?.id === song.id && playing
                      ? <Pause size={22} fill="currentColor"/>
                      : <Play size={22} fill="currentColor"/>
                    }
                  </button>
                </div>

                <div className="song-info">
                  <div>
                    <h3>{song.title}</h3>
                    <p>{song.artist}</p>
                  </div>
                  <span className="track-number">
                    {String(song.id).padStart(2, '0')}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {filteredSongs.length === 0 && (
            <p className="no-results">No tracks found. Try another search.</p>
          )}
        </section>

      </main>

      <footer className="player">

        <div className="player-song">
          {currentSong ? (
            <>
              <img src={currentSong.cover} alt=""/>
              <div>
                <h4>{currentSong.title}</h4>
                <p>{currentSong.artist}</p>
              </div>
            </>
          ) : (
            <>
              <div className="empty-cover"><Music2/></div>
              <div>
                <h4>No song selected</h4>
                <p>Select a track to begin</p>
              </div>
            </>
          )}  
        </div>

        <div className="player-controls">
          <div className="control-buttons">
            <button
              className={shuffle ? 'control-active' : ''}
              onClick={shuffleSongs}
              title="Shuffle song cards">
              <Shuffle size={17} />
            </button>

            <button onClick={previousSong} title="Previous">
              <SkipBack size={20}/>
            </button>

            <button
              className="main-play"
              onClick={togglePlay}
              title={playing ? 'Pause' : 'Play'}
            >
              {playing
                ? <Pause size={20} fill="currentColor"/>
                : <Play size={20} fill="currentColor"/>
              }
            </button>

            <button onClick={nextSong} title="Next">
              <SkipForward size={20}/>
            </button>

            <button
              className={repeat ? 'control-active' : ''}
              onClick={() => setRepeat(!repeat)}
              title="Repeat"
            >
              <Repeat size={17}/>
            </button>
          </div>

          <div className="progress">
            <span>{formatTime(currentTime)}</span>

            <input
              type="range"
              className="seek-bar"
              min="0"
              max={duration || 0}
              value={Math.min(currentTime, duration || 0)}
              onChange={handleSeek}
            />

            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div className="volume">
          <Volume2 size={18}/>

          <input
            type="range"
            className="volume-bar"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={e => setVolume(Number(e.target.value))}
          />
        </div>

      </footer>
      {/* Side panel overlay */}
      <button className={`menu-overlay ${menuOpen ? 'show' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-label="Close menu"
        tabIndex={menuOpen ? 0 : -1}/>

        {/* Side panel */}
        <aside className={`side-panel ${menuOpen ? 'open' : ''}`}>
        <div className="side-panel-header">
        <h2>ALL PHONK</h2>

        <button
        className="close-menu"
        onClick={() => setMenuOpen(false)}
        aria-label="Close menu">
        ×
      </button>
  </div>

  <div className="side-panel-content">
    <div className="announcement-icon">📢</div>

    <h3>Something exciting is coming!</h3>

    <p>
      More songs will be added and new features
      will be added soon.
    </p>

    <span className="coming-soon">STAY TUNED</span>
  </div>
</aside>
    </div>
  )
}

export default App
