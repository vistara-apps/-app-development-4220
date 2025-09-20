import React, { useState } from 'react'
import { Wand2, RefreshCw, FileText, Eye } from 'lucide-react'

export const ScriptEditor = ({ project, onGenerate, onUpdate, generating }) => {
  const [script, setScript] = useState(project.script || '')
  const [showPreview, setShowPreview] = useState(false)

  const handleScriptChange = (value) => {
    setScript(value)
    onUpdate({ script: value })
  }

  const formatScript = (text) => {
    // Simple script formatting - split into scenes and dialogue
    const lines = text.split('\n').filter(line => line.trim())
    let formattedContent = []
    
    lines.forEach((line, index) => {
      const trimmed = line.trim()
      
      // Scene headers (lines in all caps or starting with scene indicators)
      if (trimmed.toUpperCase() === trimmed && trimmed.length > 5) {
        formattedContent.push(
          <div key={index} className="font-bold text-lg text-primary mt-6 mb-3 border-b-2 border-primary/20 pb-2">
            {trimmed}
          </div>
        )
      }
      // Character names (lines ending with colon or in parentheses)
      else if (trimmed.endsWith(':') || (trimmed.startsWith('(') && trimmed.endsWith(')'))) {
        formattedContent.push(
          <div key={index} className="font-semibold text-text-primary mt-4 mb-1 uppercase tracking-wide">
            {trimmed}
          </div>
        )
      }
      // Dialogue and action
      else {
        formattedContent.push(
          <div key={index} className="text-text-secondary mb-2 leading-relaxed">
            {trimmed}
          </div>
        )
      }
    })
    
    return formattedContent
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading1 text-text-primary mb-2">Script Editor</h2>
          <p className="text-text-secondary">
            Generate or edit your story script. This will be used to create the storyboard.
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowPreview(!showPreview)}
            className={`btn-secondary flex items-center space-x-2 ${showPreview ? 'bg-primary text-white' : ''}`}
          >
            <Eye className="w-4 h-4" />
            <span>{showPreview ? 'Edit' : 'Preview'}</span>
          </button>
          
          <button
            onClick={onGenerate}
            disabled={generating || !project.prompt}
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
                <span>Generate Script</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Story Prompt */}
      <div className="card">
        <div className="flex items-center space-x-2 mb-3">
          <FileText className="w-5 h-5 text-primary" />
          <h3 className="font-semibold text-text-primary">Story Prompt</h3>
        </div>
        <p className="text-text-secondary bg-gray-50 p-4 rounded-lg">
          {project.prompt || 'No prompt provided'}
        </p>
      </div>

      {/* Script Editor/Preview */}
      <div className="card">
        {showPreview ? (
          <div className="min-h-96">
            <h3 className="font-semibold text-text-primary mb-4 flex items-center space-x-2">
              <Eye className="w-5 h-5" />
              <span>Script Preview</span>
            </h3>
            
            {script ? (
              <div className="prose max-w-none">
                {formatScript(script)}
              </div>
            ) : (
              <div className="text-center py-12 text-text-secondary">
                <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No script content yet. Generate or write your script to see the preview.</p>
              </div>
            )}
          </div>
        ) : (
          <div>
            <label className="block font-semibold text-text-primary mb-3">
              Script Content
            </label>
            <textarea
              value={script}
              onChange={(e) => handleScriptChange(e.target.value)}
              className="w-full h-96 p-4 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none font-mono text-sm"
              placeholder="Your script will appear here after generation, or you can write it manually..."
            />
            
            <div className="mt-3 text-sm text-text-secondary">
              <p className="mb-2"><strong>Script Format Tips:</strong></p>
              <ul className="space-y-1 text-xs">
                <li>• Use ALL CAPS for scene headers (e.g., "SCENE 1: FOREST CLEARING")</li>
                <li>• Character names should end with a colon (e.g., "HERO:")</li>
                <li>• Action descriptions in plain text</li>
                <li>• Keep dialogue concise and engaging</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Progress Indicator */}
      {script && (
        <div className="card bg-green-50 border border-green-200">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="font-medium text-green-800">Script Complete</p>
              <p className="text-sm text-green-600">Ready to generate storyboard</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}