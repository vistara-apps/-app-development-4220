import React, { useState } from 'react'
import { Play, Pause, RotateCcw, Download, Wand2, RefreshCw, Volume2, VolumeX } from 'lucide-react'

export const AnimationPlayer = ({ project, onGenerate, generating }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration] = useState(15) // Mock duration
  const [isMuted, setIsMuted] = useState(false)

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying)
  }

  const handleRestart = () => {
    setCurrentTime(0)
    setIsPlaying(false)
  }

  const handleExport = (format) => {
    // Mock export functionality
    const filename = `${project.title.replace(/\s+/g, '_')}.${format}`
    console.log(`Exporting as ${filename}`)
    // In a real app, this would trigger the actual export
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const exportFormats = [
    { format: 'mp4', name: 'MP4 Video', description: 'Best for social media' },
    { format: 'gif', name: 'Animated GIF', description: 'Perfect for presentations' },
    { format: 'mov', name: 'MOV Video', description: 'High quality for editing' },
    { format: 'webm', name: 'WebM Video', description: 'Optimized for web' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading1 text-text-primary mb-2">Animation Player</h2>
          <p className="text-text-secondary">
            Generate and preview your animated story. Export in multiple formats when ready.
          </p>
        </div>
        
        <button
          onClick={onGenerate}
          disabled={generating || !project.storyboardData}
          className="btn-primary flex items-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {generating ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Wand2 className="w-4 h-4" />
              <span>Generate Animation</span>
            </>
          )}
        </button>
      </div>

      {/* Animation Player */}
      <div className="card">
        {project.animationData ? (
          <div className="space-y-4">
            {/* Video Player Area */}
            <div className="relative bg-black rounded-lg aspect-video flex items-center justify-center">
              {/* Mock Animation Preview */}
              <div className="relative w-full h-full bg-gradient-to-br from-blue-900 to-purple-900 rounded-lg overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 opacity-20">
                  <div className="w-full h-full bg-gradient-to-r from-blue-400 to-purple-400 animate-pulse"></div>
                </div>
                
                {/* Mock Character Animation */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className={`w-32 h-32 bg-gradient-to-br from-orange-400 to-orange-500 rounded-full transition-transform duration-1000 ${isPlaying ? 'animate-bounce' : ''}`}>
                      {/* Character features */}
                      <div className="absolute top-8 left-8 w-4 h-4 bg-white rounded-full"></div>
                      <div className="absolute top-8 right-8 w-4 h-4 bg-white rounded-full"></div>
                      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 w-8 h-4 bg-white rounded-full"></div>
                    </div>
                  </div>
                </div>
                
                {/* Play/Pause Overlay */}
                {!isPlaying && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                    <button
                      onClick={handlePlayPause}
                      className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center text-black hover:bg-white transition-colors"
                    >
                      <Play className="w-8 h-8 ml-1" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Player Controls */}
            <div className="space-y-3">
              {/* Progress Bar */}
              <div className="flex items-center space-x-3">
                <span className="text-sm text-text-secondary w-12">{formatTime(currentTime)}</span>
                <div className="flex-1 bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(currentTime / duration) * 100}%` }}
                  ></div>
                </div>
                <span className="text-sm text-text-secondary w-12">{formatTime(duration)}</span>
              </div>

              {/* Control Buttons */}
              <div className="flex items-center justify-center space-x-4">
                <button
                  onClick={handleRestart}
                  className="p-2 text-text-secondary hover:text-text-primary transition-colors"
                >
                  <RotateCcw className="w-5 h-5" />
                </button>
                
                <button
                  onClick={handlePlayPause}
                  className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors"
                >
                  {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                </button>
                
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 text-text-secondary hover:text-text-primary transition-colors"
                >
                  {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-16">
            <Play className="w-16 h-16 text-text-secondary mx-auto mb-4 opacity-50" />
            <h3 className="text-heading1 text-text-primary mb-2">No animation yet</h3>
            <p className="text-text-secondary mb-6">
              {project.storyboardData 
                ? 'Generate your animation from the storyboard to preview it here.'
                : 'Complete your storyboard first, then generate the animation.'
              }
            </p>
            {project.storyboardData && (
              <button
                onClick={onGenerate}
                disabled={generating}
                className="btn-primary"
              >
                Generate Animation
              </button>
            )}
          </div>
        )}
      </div>

      {/* Export Options */}
      {project.animationData && (
        <div className="card">
          <h3 className="font-semibold text-text-primary mb-4 flex items-center space-x-2">
            <Download className="w-5 h-5" />
            <span>Export Options</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exportFormats.map((format) => (
              <button
                key={format.format}
                onClick={() => handleExport(format.format)}
                className="p-4 border border-gray-200 rounded-lg text-left hover:border-primary hover:bg-primary/5 transition-colors"
              >
                <div className="font-medium text-text-primary mb-1">
                  {format.name}
                </div>
                <div className="text-sm text-text-secondary">
                  {format.description}
                </div>
              </button>
            ))}
          </div>
          
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>Pro Tip:</strong> MP4 format works best for social media platforms like YouTube, Instagram, and TikTok.
            </p>
          </div>
        </div>
      )}

      {/* Animation Stats */}
      {project.animationData && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary mb-1">
              {project.storyboardData?.scenes?.length || 0}
            </div>
            <div className="text-text-secondary">Scenes</div>
          </div>
          
          <div className="card text-center">
            <div className="text-2xl font-bold text-accent mb-1">
              {duration}s
            </div>
            <div className="text-text-secondary">Duration</div>
          </div>
          
          <div className="card text-center">
            <div className="text-2xl font-bold text-green-500 mb-1">
              1080p
            </div>
            <div className="text-text-secondary">Quality</div>
          </div>
        </div>
      )}
    </div>
  )
}