import { createIframeLink } from '@/lib/utils'
import React from 'react'

const VideoPlayer = ({ videoId }: VideoPlayerProps) => {
  return (
    <div className='video-player'>
      <iframe
        src={createIframeLink(videoId)}
        loading='lazy'
        title='Video Player'
        allowFullScreen
        style={{ border: 0, zIndex: 50 }}
        allow='accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture'
      ></iframe>
    </div>
  )
}

export default VideoPlayer
