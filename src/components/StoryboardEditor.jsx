import React, { useState } from 'react'
import { Wand2, RefreshCw, Image, Grid, Plus, Trash2 } from 'lucide-react'

export const StoryboardEditor = ({ project, onGenerate, onUpdate, generating }) => {
  const [storyboardData, setStoryboardData] = useState(project.storyboardData || { scenes: [] })

  const handleAddScene = () => {
    const newScene = {
      id: Date.now(),
      title: `Scene ${storyboardData.scenes.length + 1}`,
      description: '',
      visualDescription: '',
      duration: 3
    }
    
    const updatedData = {
      ...storyboardData,
      scenes: [...storyboardData.scenes, newScene]
    }
    
    setStoryboardData(updatedData)
    onUpdate({ storyboardData: updatedData })
  }

  const handleUpdateScene = (sceneId, updates) => {
    const updatedScenes = storyboardData.scenes.map(scene =>
      scene.id === sceneId ? { ...scene, ...updates } : scene
    )
    
    const updatedData = { ...storyboardData, scenes: updatedScenes }
    setStoryboardData(updatedData)
    onUpdate({ storyboardData: updatedData })
  }

  const handleDeleteScene = (sceneId) => {
    const updatedScenes = storyboardData.scenes.filter(scene => scene.id !== sceneId)
    const updatedData = { ...storyboardData, scenes: updatedScenes }
    setStoryboardData(updatedData)
    onUpdate({ storyboardData: updatedData })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading1 text-text-primary mb-2">Storyboard Editor</h2>
          <p className="text-text-secondary">
            Create visual scenes for your story. Each scene will be turned into animation.
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={handleAddScene}
            className="btn-secondary flex items-center space-x-2"
          >
            <Plus className="w-4 h-4" />
            <span>Add Scene</span>
          </button>
          
          <button
            onClick={onGenerate}
            disabled={generating || !project.script}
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
                <span>Generate Storyboard</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Script Reference */}
      {project.script && (
        <div className="card bg-blue-50 border border-blue-200">
          <div className="flex items-start space-x-3">
            <Image className="w-5 h-5 text-blue-600 mt-1" />
            <div>
              <h3 className="font-semibold text-blue-800 mb-2">Script Reference</h3>
              <p className="text-blue-700 text-sm leading-relaxed">
                {project.script.slice(0, 200)}...
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Storyboard Scenes */}
      {storyboardData.scenes.length === 0 ? (
        <div className="card text-center py-12">
          <Grid className="w-16 h-16 text-text-secondary mx-auto mb-4 opacity-50" />
          <h3 className="text-heading1 text-text-primary mb-2">No scenes yet</h3>
          <p className="text-text-secondary mb-6">
            Generate scenes from your script or add them manually to get started.
          </p>
          {project.script ? (
            <button
              onClick={onGenerate}
              disabled={generating}
              className="btn-primary"
            >
              Generate from Script
            </button>
          ) : (
            <button onClick={handleAddScene} className="btn-primary">
              Add First Scene
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {storyboardData.scenes.map((scene, index) => (
            <div key={scene.id} className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-text-primary">Scene {index + 1}</h3>
                <button
                  onClick={() => handleDeleteScene(scene.id)}
                  className="p-1 text-text-secondary hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Scene Thumbnail */}
              <div className="w-full h-32 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg mb-4 flex items-center justify-center">
                <Image className="w-8 h-8 text-text-secondary" />
              </div>

              {/* Scene Details */}
              <div className="space-y-3">
                <div>
                  <label className="block text-caption text-text-secondary mb-1">
                    Scene Title
                  </label>
                  <input
                    type="text"
                    value={scene.title}
                    onChange={(e) => handleUpdateScene(scene.id, { title: e.target.value })}
                    className="input-field text-sm"
                    placeholder="Scene title"
                  />
                </div>

                <div>
                  <label className="block text-caption text-text-secondary mb-1">
                    Description
                  </label>
                  <textarea
                    value={scene.description}
                    onChange={(e) => handleUpdateScene(scene.id, { description: e.target.value })}
                    className="input-field text-sm h-20 resize-none"
                    placeholder="What happens in this scene?"
                  />
                </div>

                <div>
                  <label className="block text-caption text-text-secondary mb-1">
                    Visual Description
                  </label>
                  <textarea
                    value={scene.visualDescription}
                    onChange={(e) => handleUpdateScene(scene.id, { visualDescription: e.target.value })}
                    className="input-field text-sm h-20 resize-none"
                    placeholder="Describe the visual elements, characters, setting..."
                  />
                </div>

                <div>
                  <label className="block text-caption text-text-secondary mb-1">
                    Duration (seconds)
                  </label>
                  <input
                    type="number"
                    value={scene.duration}
                    onChange={(e) => handleUpdateScene(scene.id, { duration: parseInt(e.target.value) || 3 })}
                    className="input-field text-sm w-24"
                    min="1"
                    max="30"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Progress Indicator */}
      {storyboardData.scenes.length > 0 && (
        <div className="card bg-green-50 border border-green-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="font-medium text-green-800">Storyboard Complete</p>
              <p className="text-sm text-green-600">{storyboardData.scenes.length} scenes ready for animation</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}