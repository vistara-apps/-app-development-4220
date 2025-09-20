import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'

const ProjectContext = createContext()

export const useProjects = () => {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider')
  }
  return context
}

export const ProjectProvider = ({ children }) => {
  const { user } = useAuth()
  const [projects, setProjects] = useState([])
  const [currentProject, setCurrentProject] = useState(null)

  useEffect(() => {
    if (user) {
      // Load user's projects from localStorage
      const storedProjects = localStorage.getItem(`projects_${user.userId}`)
      if (storedProjects) {
        setProjects(JSON.parse(storedProjects))
      }
    } else {
      setProjects([])
      setCurrentProject(null)
    }
  }, [user])

  const saveProjects = (updatedProjects) => {
    if (user) {
      localStorage.setItem(`projects_${user.userId}`, JSON.stringify(updatedProjects))
      setProjects(updatedProjects)
    }
  }

  const createProject = (projectData) => {
    if (!user) return null

    const newProject = {
      projectId: 'proj_' + Date.now(),
      userId: user.userId,
      title: projectData.title || 'Untitled Project',
      prompt: projectData.prompt || '',
      script: '',
      storyboardData: null,
      animationData: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'draft'
    }

    const updatedProjects = [...projects, newProject]
    saveProjects(updatedProjects)
    return newProject
  }

  const updateProject = (projectId, updates) => {
    const updatedProjects = projects.map(project =>
      project.projectId === projectId
        ? { ...project, ...updates, updatedAt: new Date().toISOString() }
        : project
    )
    saveProjects(updatedProjects)
    
    if (currentProject && currentProject.projectId === projectId) {
      setCurrentProject(prev => ({ ...prev, ...updates, updatedAt: new Date().toISOString() }))
    }
  }

  const deleteProject = (projectId) => {
    const updatedProjects = projects.filter(project => project.projectId !== projectId)
    saveProjects(updatedProjects)
    
    if (currentProject && currentProject.projectId === projectId) {
      setCurrentProject(null)
    }
  }

  const getProject = (projectId) => {
    return projects.find(project => project.projectId === projectId)
  }

  const value = {
    projects,
    currentProject,
    setCurrentProject,
    createProject,
    updateProject,
    deleteProject,
    getProject
  }

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  )
}