import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Play, Wand2, Edit3, Download, ArrowRight, Check } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { AuthModal } from '../components/AuthModal'

export const HomePage = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [showAuthModal, setShowAuthModal] = useState(false)

  const handleGetStarted = () => {
    if (user) {
      navigate('/dashboard')
    } else {
      setShowAuthModal(true)
    }
  }

  const features = [
    {
      icon: <Wand2 className="w-8 h-8" />,
      title: "AI Script & Storyboard Generation",
      description: "Transform your ideas into detailed scripts and visual storyboards with AI-powered creativity."
    },
    {
      icon: <Play className="w-8 h-8" />,
      title: "AI Animation Synthesis",
      description: "Convert storyboards into engaging 2D animations with customizable styles and characters."
    },
    {
      icon: <Edit3 className="w-8 h-8" />,
      title: "Iterative Refinement Tools",
      description: "Fine-tune every aspect of your story with intuitive editing tools and real-time previews."
    },
    {
      icon: <Download className="w-8 h-8" />,
      title: "Multi-Format Export",
      description: "Export your animated stories in various formats optimized for different platforms."
    }
  ]

  const pricingPlans = [
    {
      name: "Free",
      price: "$0",
      period: "forever",
      features: [
        "3 projects per month",
        "Basic animation styles",
        "Standard resolution exports",
        "Community support"
      ],
      cta: "Get Started",
      popular: false
    },
    {
      name: "Basic",
      price: "$15",
      period: "per month",
      features: [
        "10 projects per month",
        "All animation styles",
        "HD exports",
        "Email support",
        "Script templates"
      ],
      cta: "Start Free Trial",
      popular: true
    },
    {
      name: "Pro",
      price: "$45",
      period: "per month",
      features: [
        "Unlimited projects",
        "Premium animation styles",
        "4K exports",
        "Priority support",
        "Custom character creation",
        "Team collaboration"
      ],
      cta: "Start Free Trial",
      popular: false
    }
  ]

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-float"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-pink-400/20 to-orange-400/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }}></div>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center lg:text-left"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-caption mb-6"
              >
                <Sparkles className="w-4 h-4" />
                <span>AI-Powered Story Creation</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="text-4xl lg:text-5xl xl:text-6xl font-bold text-text-primary mb-6 leading-tight"
              >
                Turn your ideas into
                <span className="text-primary block">animated stories</span>
                <span className="text-accent">instantly</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="text-xl text-text-secondary mb-8 leading-relaxed max-w-lg mx-auto lg:mx-0"
              >
                Create professional animated stories from simple text prompts. Our AI handles the scriptwriting, storyboarding, and animation so you can focus on your creativity.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <button
                  onClick={handleGetStarted}
                  className="btn-primary group flex items-center justify-center space-x-2"
                >
                  <span>Start Creating</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="btn-outline">
                  Watch Demo
                </button>
              </motion.div>
            </motion.div>

            {/* Right Content - Animated Character */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="relative"
            >
              <div className="relative">
                {/* Main Character Container */}
                <div className="relative bg-gradient-to-br from-orange-100 to-pink-100 rounded-3xl p-8 animate-float">
                  {/* Character Illustration */}
                  <div className="relative w-full h-96 bg-gradient-to-br from-orange-200 to-pink-200 rounded-2xl overflow-hidden">
                    {/* Stylized Character */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        {/* Character Body */}
                        <div className="w-32 h-40 bg-gradient-to-br from-orange-300 to-orange-400 rounded-full relative">
                          {/* Character Face */}
                          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-gradient-to-br from-orange-200 to-orange-300 rounded-full">
                            {/* Eyes */}
                            <div className="absolute top-6 left-4 w-3 h-3 bg-text-primary rounded-full"></div>
                            <div className="absolute top-6 right-4 w-3 h-3 bg-text-primary rounded-full"></div>
                            {/* Nose */}
                            <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-1 h-2 bg-orange-400 rounded-full"></div>
                            {/* Smile */}
                            <div className="absolute top-12 left-1/2 transform -translate-x-1/2 w-6 h-3 border-b-2 border-text-primary rounded-full"></div>
                          </div>
                          
                          {/* Arms */}
                          <div className="absolute top-16 -left-8 w-6 h-16 bg-gradient-to-br from-orange-300 to-orange-400 rounded-full transform rotate-12"></div>
                          <div className="absolute top-16 -right-8 w-6 h-16 bg-gradient-to-br from-orange-300 to-orange-400 rounded-full transform -rotate-12"></div>
                          
                          {/* Legs */}
                          <div className="absolute bottom-0 left-6 w-6 h-20 bg-gradient-to-br from-orange-300 to-orange-400 rounded-full"></div>
                          <div className="absolute bottom-0 right-6 w-6 h-20 bg-gradient-to-br from-orange-300 to-orange-400 rounded-full"></div>
                        </div>
                        
                        {/* Magic Sparkles */}
                        <div className="absolute -top-4 -right-4 w-6 h-6 text-accent animate-pulse">
                          <Sparkles className="w-full h-full" />
                        </div>
                        <div className="absolute top-8 -left-6 w-4 h-4 text-primary animate-pulse" style={{ animationDelay: '1s' }}>
                          <Sparkles className="w-full h-full" />
                        </div>
                        <div className="absolute -bottom-2 right-8 w-5 h-5 text-purple-500 animate-pulse" style={{ animationDelay: '2s' }}>
                          <Sparkles className="w-full h-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Floating Elements */}
                  <div className="absolute -top-4 left-8 bg-surface rounded-lg shadow-card p-3 animate-float" style={{ animationDelay: '1s' }}>
                    <Edit3 className="w-6 h-6 text-primary" />
                  </div>
                  
                  <div className="absolute top-12 -right-4 bg-surface rounded-lg shadow-card p-3 animate-float" style={{ animationDelay: '2s' }}>
                    <Play className="w-6 h-6 text-accent" />
                  </div>
                  
                  <div className="absolute -bottom-4 right-12 bg-surface rounded-lg shadow-card p-3 animate-float" style={{ animationDelay: '0.5s' }}>
                    <Download className="w-6 h-6 text-purple-500" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-display text-text-primary mb-6">
              Everything you need to create amazing stories
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              From initial idea to final animation, our AI-powered platform handles every step of the creative process.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card text-center hover:shadow-lg transition-shadow duration-300"
              >
                <div className="text-primary mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-heading1 text-text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-text-secondary">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-display text-text-primary mb-6">
              Choose your creative journey
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Start free and upgrade as your storytelling needs grow. No hidden fees, cancel anytime.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`card relative ${plan.popular ? 'ring-2 ring-primary scale-105' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary text-white px-4 py-1 rounded-full text-caption font-medium">
                    Most Popular
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h3 className="text-heading1 text-text-primary mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-text-primary">{plan.price}</span>
                    <span className="text-text-secondary">/{plan.period}</span>
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-text-secondary">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={handleGetStarted}
                  className={plan.popular ? 'btn-primary w-full' : 'btn-outline w-full'}
                >
                  {plan.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-display mb-6">
              Ready to bring your stories to life?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of creators who are already using StorySynth AI to create amazing animated content.
            </p>
            <button
              onClick={handleGetStarted}
              className="bg-white text-primary px-8 py-4 rounded-lg font-medium text-lg hover:bg-gray-100 transition-colors duration-200"
            >
              Start Creating for Free
            </button>
          </motion.div>
        </div>
      </section>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={() => {
          setShowAuthModal(false)
          navigate('/dashboard')
        }}
      />
    </div>
  )
}