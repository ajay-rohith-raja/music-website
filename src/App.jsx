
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
  }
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

          <button className="menu-button" aria-label="More options">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </header>

        <section className="hero">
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
    </div>
  )
}

export default App
