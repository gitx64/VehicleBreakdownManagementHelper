import React from 'react'


function VideoBackground() {
  return (
    <div className="video-background" style={{
      position: 'fixed',
      width: '100%',
      height: '100%',
      top: 0,
      left: 0,
      zIndex: -1,
      overflow: 'hidden'
    }}>
      {/* You can add actual video here later */}
      <div style={{
        position: 'absolute',
        width: '100%',
        height: '100%',
        background: 'linear-gradient(135deg, #212529 0%, #343a40 100%)'
      }}></div>
    </div>
  )
}

export default VideoBackground
