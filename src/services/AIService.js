import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export class AIService {
  static async generateScript(prompt) {
    try {
      // Mock AI response for demo - replace with real API call
      if (!import.meta.env.VITE_OPENAI_API_KEY) {
        return this.getMockScript(prompt)
      }

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a professional screenwriter. Create engaging scripts for animated stories. Format with scene headers in ALL CAPS, character names followed by colons, and clear action descriptions.'
          },
          {
            role: 'user',
            content: `Create a detailed script for this story: ${prompt}`
          }
        ],
        max_tokens: 1500,
      })

      return response.choices[0].message.content
    } catch (error) {
      console.error('Script generation error:', error)
      return this.getMockScript(prompt)
    }
  }

  static async generateStoryboard(script) {
    try {
      // Mock AI response for demo - replace with real API call
      if (!import.meta.env.VITE_OPENAI_API_KEY) {
        return this.getMockStoryboard(script)
      }

      const response = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          {
            role: 'system',
            content: 'You are a storyboard artist. Break down scripts into visual scenes with detailed descriptions for animation.'
          },
          {
            role: 'user',
            content: `Create a detailed storyboard from this script: ${script}`
          }
        ],
        max_tokens: 1000,
      })

      const content = response.choices[0].message.content
      return this.parseStoryboardContent(content)
    } catch (error) {
      console.error('Storyboard generation error:', error)
      return this.getMockStoryboard(script)
    }
  }

  static async generateAnimation(storyboardData) {
    try {
      // Mock animation generation - in real app, this would call video generation API
      await new Promise(resolve => setTimeout(resolve, 3000)) // Simulate processing time
      
      return {
        id: Date.now(),
        url: '/mock-animation.mp4',
        duration: storyboardData.scenes?.reduce((total, scene) => total + (scene.duration || 3), 0) || 15,
        format: 'mp4',
        resolution: '1080p',
        createdAt: new Date().toISOString()
      }
    } catch (error) {
      console.error('Animation generation error:', error)
      throw new Error('Failed to generate animation')
    }
  }

  // Mock responses for demo purposes
  static getMockScript(prompt) {
    return `SCENE 1: MAGICAL FOREST CLEARING

A beautiful forest clearing bathed in golden sunlight. Colorful flowers bloom around a crystal-clear pond.

NARRATOR:
In a land far away, where magic flows like rivers and dreams take flight...

SCENE 2: HERO'S INTRODUCTION

A young adventurer emerges from behind the trees, eyes wide with wonder.

HERO:
I've never seen anything so beautiful! This must be the place the old wizard told me about.

The hero approaches the pond carefully, noticing sparkles dancing on the water's surface.

SCENE 3: THE DISCOVERY

As the hero reaches toward the water, it begins to glow with a soft blue light.

HERO:
What's happening?

Suddenly, a magical creature appears - a small, glowing fairy with iridescent wings.

FAIRY:
Welcome, brave one. You have found the Fountain of Stories, where every tale begins.

SCENE 4: THE ADVENTURE BEGINS

The fairy gestures toward the water, which now shows swirling images of distant lands.

FAIRY:
Choose your destiny, and let your story unfold.

HERO:
I choose... adventure!

The hero steps forward as the scene fills with magical light.

THE END`
  }

  static getMockStoryboard(script) {
    return {
      scenes: [
        {
          id: 1,
          title: "Opening - Magical Forest",
          description: "Establish the magical setting and mood",
          visualDescription: "Wide shot of enchanted forest clearing with golden sunlight filtering through trees, colorful wildflowers, crystal pond reflecting light",
          duration: 4
        },
        {
          id: 2,
          title: "Hero Entrance",
          description: "Introduce the main character",
          visualDescription: "Young hero emerges from behind large oak tree, wearing simple adventure gear, expression of wonder and curiosity",
          duration: 3
        },
        {
          id: 3,
          title: "Magic Pond Discovery",
          description: "Hero discovers the magical properties of the pond",
          visualDescription: "Close-up of hero's face showing amazement, then pan to pond beginning to glow with blue ethereal light, sparkles dancing on surface",
          duration: 4
        },
        {
          id: 4,
          title: "Fairy Appears",
          description: "The magical guide reveals herself",
          visualDescription: "Small luminous fairy materializes above the pond, iridescent wings catching light, gentle smile, surrounded by floating sparkles",
          duration: 3
        },
        {
          id: 5,
          title: "The Call to Adventure",
          description: "Hero accepts the challenge",
          visualDescription: "Hero and fairy facing each other, determination in hero's eyes, magical energy swirling around them, bright light crescendo",
          duration: 4
        }
      ]
    }
  }

  static parseStoryboardContent(content) {
    // Simple parser for AI-generated storyboard content
    const scenes = []
    const lines = content.split('\n').filter(line => line.trim())
    
    let currentScene = null
    let sceneCounter = 1
    
    lines.forEach(line => {
      const trimmed = line.trim()
      
      if (trimmed.toLowerCase().includes('scene') || trimmed.startsWith(`${sceneCounter}.`)) {
        if (currentScene) {
          scenes.push(currentScene)
        }
        currentScene = {
          id: sceneCounter++,
          title: trimmed,
          description: '',
          visualDescription: '',
          duration: 3
        }
      } else if (currentScene && trimmed) {
        if (!currentScene.description) {
          currentScene.description = trimmed
        } else {
          currentScene.visualDescription += (currentScene.visualDescription ? ' ' : '') + trimmed
        }
      }
    })
    
    if (currentScene) {
      scenes.push(currentScene)
    }
    
    return { scenes }
  }
}