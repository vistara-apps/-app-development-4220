import React, { useState } from 'react'
import { X, Sparkles } from 'lucide-react'
import { useProjects } from '../contexts/ProjectContext'
import { Modal } from './Modal'
import toast from 'react-hot-toast'

export const CreateProjectModal = ({ isOpen, onClose, onSuccess }) => {
  const { createProject } = useProjects()
  const [title, setTitle] = useState('')
  const [prompt, setPrompt] = useState('')
  const [animationStyle, setAnimationStyle] = useState('cartoon')
  const [loading, setLoading] = useState(false)

  const animationStyles = [
    { id: 'cartoon', name: 'Cartoon', description: 'Colorful and playful animations' },
    { id: 'realistic', name: 'Realistic', description: 'Life-like character movements' },
    { id: 'minimalist', name: 'Minimalist', description: 'Clean and simple designs' },
    { id: 'fantasy', name: 'Fantasy', description: 'Magical and ethereal style' }
  ]

  const promptExamples = [
    "A brave little mouse goes on an adventure to find the magical cheese kingdom.",
    "A robot learns about friendship in a futuristic city filled with flying cars.",
    "Two best friends discover a secret garden that can grant wishes.",
    "A young wizard's first day at magic school doesn't go as planned."
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim()) {
      toast.error('Please enter a project title')
      return
    }
    if (!prompt.trim()) {
      toast.error('Please enter a story prompt')
      return
    }

    setLoading(true)
    try {
      const project = createProject({
        title: title.trim(),
        prompt: prompt.trim(),
        animationStyle
      })
      
      toast.success('Project created successfully!')
      onSuccess(project.projectId)
      setTitle('')
      setPrompt('')
      setAnimationStyle('cartoon')
    } catch (error) {
      toast.error('Failed to create project')
    }
    setLoading(false)
  }

  const handleExampleClick = (example) => {
    setPrompt(example)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="bg-surface rounded-lg p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-primary" />
            <h2 className="text-heading1">Create New Project</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-text-secondary hover:text-text-primary"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Project Title */}
          <div>
            <label className="block text-caption text-text-secondary mb-2">
              Project Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="input-field"
              placeholder="My Amazing Story"
              required
            />
          </div>

          {/* Story Prompt */}
          <div>
            <label className="block text-caption text-text-secondary mb-2">
              Story Prompt
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="input-field h-32 resize-none"
              placeholder="Describe your story idea. What happens? Who are the characters? What's the setting?"
              required
            />
            
            {/* Example Prompts */}
            <div className="mt-3">
              <p className="text-caption text-text-secondary mb-2">Try these examples:</p>
              <div className="grid grid-cols-1 gap-2">
                {promptExamples.map((example, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleExampleClick(example)}
                    className="text-left p-3 bg-gray-50 rounded-lg text-sm text-text-secondary hover:bg-gray-100 transition-colors"
                  >
                    "{example}"
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Animation Style */}
          <div>
            <label className="block text-caption text-text-secondary mb-3">
              Animation Style
            </label>
            <div className="grid grid-cols-2 gap-3">
              {animationStyles.map((style) => (
                <label
                  key={style.id}
                  className={`
                    relative p-4 border-2 rounded-lg cursor-pointer transition-colors
                    ${animationStyle === style.id 
                      ? 'border-primary bg-primary/5' 
                      : 'border-gray-200 hover:border-gray-300'
                    }
                  `}
                >
                  <input
                    type="radio"
                    name="animationStyle"
                    value={style.id}
                    checked={animationStyle === style.id}
                    onChange={(e) => setAnimationStyle(e.target.value)}
                    className="sr-only"
                  />
                  <div className="font-medium text-text-primary mb-1">
                    {style.name}
                  </div>
                  <div className="text-sm text-text-secondary">
                    {style.description}
                  </div>
                  {animationStyle === style.id && (
                    <div className="absolute top-2 right-2 w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    </div>
                  )}
                </label>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : 'Create Project'}
            </button>
          </div>
        </form>
      </div>
    </Modal>
  )
}