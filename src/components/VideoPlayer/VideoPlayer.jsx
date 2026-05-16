import React, { useRef, useState, useCallback } from 'react'
import './VideoPlayer.css'

const VideoPlayer = ({ videoUrl, title }) => {
  
  const videoRef = useRef(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted]     = useState(false)
  const [progress, setProgress]   = useState(0)       
  const [duration, setDuration]   = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [showControls, setShowControls] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const controlsTimer = useRef(null)

  //Play / Pause
  const togglePlay = useCallback(() => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) {
      video.play()
      setIsPlaying(true)
    } else {
      video.pause()
      setIsPlaying(false)
    }
  }, [])

  //Mute / Unmute
  const toggleMute = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setIsMuted(video.muted)
  }, [])

  //Update progress bar as video plays 
  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    const pct = (video.currentTime / video.duration) * 100
    setProgress(pct)
    setCurrentTime(video.currentTime)
  }, [])

  //When video metadata loads, get duration
  const handleLoadedMetadata = useCallback(() => {
    const video = videoRef.current
    if (video) setDuration(video.duration)
  }, [])

  //Seek: click on progress bar
  const handleSeek = useCallback((e) => {
    const bar   = e.currentTarget
    const rect  = bar.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    const video = videoRef.current
    if (!video) return
    video.currentTime = ratio * video.duration
  }, [])

  //Auto-hide controls 
  const handleMouseMove = useCallback(() => {
    setShowControls(true)
    clearTimeout(controlsTimer.current)
    controlsTimer.current = setTimeout(() => {
      if (isPlaying) setShowControls(false)
    }, 3000)
  }, [isPlaying])

  //Fullscreen
  const toggleFullscreen = useCallback(() => {
    const wrapper = videoRef.current?.parentElement
    if (!document.fullscreenElement) {
      wrapper?.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }, [])

  //Format seconds → "m:ss"
  const formatTime = (secs) => {
    if (isNaN(secs)) return '0:00'
    const m = Math.floor(secs / 60)
    const s = Math.floor(secs % 60).toString().padStart(2, '0')
    return `${m}:${s}`
  }

  return (
    <div
      className={`video-player ${showControls ? '' : 'video-player--hide-cursor'}`}
      onMouseMove={handleMouseMove}
    >
      {/* HTML5 video element */}
      <video
        ref={videoRef}
        className="video-player__video"
        src={videoUrl}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
        onClick={togglePlay}
      />

      {/* Big play icon in center (when paused) */}
      {!isPlaying && (
        <div className="video-player__big-play" onClick={togglePlay}>
          ▶
        </div>
      )}

      {/* Controls bar - shown on hover */}
      <div className={`video-player__controls ${showControls ? 'visible' : ''}`}>

        {/* Movie title */}
        <div className="video-player__title">{title}</div>

        {/* Progress bar */}
        <div
          className="video-player__progress-bar"
          onClick={handleSeek}
        >
          <div
            className="video-player__progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Bottom row: buttons + time */}
        <div className="video-player__bottom">
          <div className="video-player__left-btns">
            {/* Play/Pause */}
            <button className="video-player__btn" onClick={togglePlay}>
              {isPlaying ? '⏸' : '▶'}
            </button>

            {/* Mute */}
            <button className="video-player__btn" onClick={toggleMute}>
              {isMuted ? '🔇' : '🔊'}
            </button>

            {/* Time display */}
            <span className="video-player__time">
              {formatTime(currentTime)} / {formatTime(duration)}
            </span>
          </div>

          <div className="video-player__right-btns">
            {/* Fullscreen */}
            <button className="video-player__btn" onClick={toggleFullscreen}>
              {isFullscreen ? '⛶' : '⛶'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoPlayer
