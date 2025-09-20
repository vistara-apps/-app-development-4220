import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Play, Download, Edit3, Wand2, Save, RotateCcw } from 'lucide-react'
import { useProjects } from '../contexts/ProjectContext'
import { ScriptEditor } from '../components/ScriptEditor'
import { StoryboardEditor } from '../components/StoryboardEditor'
import { AnimationPlayer } from '../components/AnimationPlayer'
import { AIService } from '../services/AIService'
import toast from 'react-hot-toast'

const tabs = [
  { id: 'script', name: 'Script', icon: Edit3 },
  { id: 'storyboard', name: 'Storyboard', icon: Wand2 },
  { id: 'animation', name: 'Animation', icon: Play }
]

export const ProjectPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getProject, updateProject, currentProject, setCurrentProject } = useProjects()
  const [activeTab, setActiveTab] = useState('script')
  const [loading, setLoading] = useState(false)
  const [generating, setGenerating] = useState(false)

  useEffect(() => {
    const project = getProject(id)
    if (!project) {
      toast.error('Project not found')
      navigate('/dashboard')
      return
    }
    setCurrentProject(project)
  }, [id, getProject, navigate, setCurrentProject])

  if (!currentProject) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-text-secondary">Loading project...</p>
        </div>
      </div>
    )
  }

  const handleGenerateScript = async () => {
    if (!currentProject.prompt) {
      toast.error('Please add a story prompt first')
      return
    }

    setGenerating(true)
    try {
      const script = await AIService.generateScript(currentProject.prompt)
      updateProject(currentProject.projectId, { script, status: 'processing' })
      setCurrentProject(prev => ({ ...prev, script, status: 'processing' }))
      toast.success('Script generated successfully!')
    } catch (error) {
      toast.error('Failed to generate script')
    }
    setGenerating(false)
  }

  const handleGenerateStoryboard = async () => {
    if (!currentProject.script) {
      toast.error('Please generate a script first')
      return
    }

    setGenerating(true)
    try {
      const storyboardData = await AIService.generateStoryboard(currentProject.script)
      updateProject(currentProject.projectId, { storyboardData, status: 'processing' })
      setCurrentProject(prev => ({ ...prev, storyboardData, status: 'processing' }))
      toast.success('Storyboard generated successfully!')
    } catch (error) {
      toast.error('Failed to generate storyboard')
    }
    setGenerating(false)
  }

  const handleGenerateAnimation = async () => {
    if (!currentProject.storyboardData) {
      toast.error('Please generate a storyboard first')
      return
    }

    setGenerating(true)
    try {
      const animationData = await AIService.generateAnimation(currentProject.storyboardData)
      updateProject(currentProject.projectId, { animationData, status: 'completed' })
      setCurrentProject(prev => ({ ...prev, animationData, status: 'completed' }))
      toast.success('Animation generated successfully!')
    } catch (error) {
      toast.error('Failed to generate animation')
    }
    setGenerating(false)
  }

  const handleSaveProject = () => {
    updateProject(currentProject.projectId, currentProject)
    toast.success('Project saved successfully!')
  }

  const getTabProgress = (tabId) => {
    switch (tabId) {
      case 'script':
        return currentProject.script ? 100 : 0
      case 'storyboard':
        return currentProject.storyboardData ? 100 : 0
      case 'animation':
        return currentProject.animationData ? 100 : 0
      default:
        return 0
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="bg-surface border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="p-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-heading1 text-text-primary">{currentProject.title}</h1>
                <p className="text-text-secondary text-sm">
                  Status: <span className={`capitalize ${
                    currentProject.status === 'completed' ? 'text-green-600' :
                    currentProject.status === 'processing' ? 'text-yellow-600' :
                    'text-gray-600'
                  }`}>
                    {currentProject.status}
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={handleSaveProject}
                className="btn-secondary flex items-center space-x-2"
              >
                <Save className="w-4 h-4" />
                <span>Save</span>
              </button>
              
              {currentProject.animationData && (
                <button className="btn-outline flex items-center space-x-2">
                  <Download className="w-4 h-4" />
                  <span>Export</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-surface border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6">
          <nav className="flex space-x-8">
            {tabs.map((tab) => {
              const Icon = tab.icon
              const progress = getTabProgress(tab.id)
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    relative py-4 px-2 text-sm font-medium transition-colors
                    ${activeTab === tab.id 
                      ? 'text-primary border-b-2 border-primary' 
                      : 'text-text-secondary hover:text-text-primary'
                    }
                  `}
                >
                  <div className="flex items-center space-x-2">
                    <Icon className="w-4 h-4" />
                    <span>{tab.name}</span>
                    {progress > 0 && (
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    )}
                  </div>
                </button>
              )
            })}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 py-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'script' && (
            <ScriptEditor
              project={currentProject}
              onGenerate={handleGenerateScript}
              onUpdate={(updates) => {
                updateProject(currentProject.projectId, updates)
                setCurrentProject(prev => ({ ...prev, ...updates }))
              }}
              generating={generating}
            />
          )}

          {activeTab === 'storyboard' && (
            <StoryboardEditor
              project={currentProject}
              onGenerate={handleGenerateStoryboard}
              onUpdate={(updates) => {
                updateProject(currentProject.projectId, updates)
                setCurrentProject(prev => ({ ...prev, ...updates }))
              }}
              generating={generating}
            />
          )}

          {activeTab === 'animation' && (
            <AnimationPlayer
              project={currentProject}
              onGenerate={handleGenerateAnimation}
              generating={generating}
            />
          )}
        </motion.div>
      </div>
    </div>
  )
}