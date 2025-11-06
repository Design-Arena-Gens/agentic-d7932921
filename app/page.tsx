'use client'

import { useState } from 'react'
import styles from './page.module.css'

const slides = [
  {
    title: "Should AI & Digital Skills Be Taught in Primary School?",
    subtitle: "An Argumentative Analysis",
    content: null,
    type: "title"
  },
  {
    title: "The Current Landscape",
    content: [
      "🌍 We live in an increasingly digital world",
      "📱 Children interact with technology from an early age",
      "🤖 AI is transforming every industry and profession",
      "🎓 Traditional education struggles to keep pace",
      "⚡ The question is not IF, but HOW and WHEN"
    ],
    type: "bullets"
  },
  {
    title: "Arguments FOR Teaching AI & Digital Skills",
    content: [
      "✅ Early Foundation: Children's brains are highly adaptable (ages 5-11)",
      "✅ Future-Ready Workforce: 85% of jobs in 2030 don't exist yet",
      "✅ Digital Citizenship: Learn online safety, privacy, and ethics early",
      "✅ Equality & Access: School ensures all children get exposure, not just privileged ones",
      "✅ Problem-Solving Skills: Computational thinking enhances logical reasoning",
      "✅ Creativity & Innovation: Technology as a tool for creative expression"
    ],
    type: "bullets"
  },
  {
    title: "Real-World Success Stories",
    content: [
      "🇬🇧 UK: Computing curriculum since 2014 (age 5+)",
      "🇪🇪 Estonia: Programming from first grade",
      "🇸🇬 Singapore: Code For Fun program in all primary schools",
      "🇫🇮 Finland: Digital competence integrated across subjects",
      "📊 Results show improved problem-solving and engagement"
    ],
    type: "bullets"
  },
  {
    title: "Arguments AGAINST Early Introduction",
    content: [
      "❌ Developmental Concerns: May not be cognitively ready",
      "❌ Screen Time: Health risks (eyesight, posture, attention span)",
      "❌ Lost Fundamentals: Time taken from reading, writing, math basics",
      "❌ Teacher Preparedness: Many teachers lack training themselves",
      "❌ Socioeconomic Divide: Requires equipment and infrastructure",
      "❌ Childhood Development: Need for play, social interaction, outdoor activities"
    ],
    type: "bullets"
  },
  {
    title: "Addressing the Concerns",
    content: [
      "⚖️ Balance is Key: 1-2 hours per week, not replacing core subjects",
      "👥 Unplugged Activities: Teach concepts without screens (sorting, patterns, algorithms)",
      "👨‍🏫 Teacher Training: Invest in professional development",
      "🎮 Age-Appropriate: Gamified learning, visual programming (Scratch, Blockly)",
      "🏫 Infrastructure Support: Government funding for equipment",
      "📏 Clear Guidelines: Manage screen time and ensure physical activity"
    ],
    type: "bullets"
  },
  {
    title: "What Should Be Taught?",
    content: [
      "Ages 5-7: Digital literacy basics, online safety, simple sequencing",
      "Ages 8-9: Visual programming (Scratch), basic AI concepts (how computers 'learn')",
      "Ages 10-11: Problem decomposition, data handling, ethical discussions",
      "Throughout: Creativity projects, collaborative work, critical thinking"
    ],
    type: "bullets"
  },
  {
    title: "The Stakes Are High",
    content: [
      "⏰ By 2030, 90% of jobs will require digital skills",
      "🌐 AI literacy will be as fundamental as reading and writing",
      "⚠️ Children not exposed early may face significant disadvantages",
      "🎯 BUT: Poor implementation can do more harm than good",
      "💡 The question isn't WHETHER to teach, but HOW to do it right"
    ],
    type: "bullets"
  },
  {
    title: "My Position: YES, with Conditions",
    content: [
      "✓ Start early BUT age-appropriately",
      "✓ Integrate thoughtfully, not replace fundamentals",
      "✓ Balance screen-based and unplugged activities",
      "✓ Invest in teacher training and school infrastructure",
      "✓ Focus on computational thinking, not just coding",
      "✓ Emphasize ethics, safety, and responsible use",
      "✓ Ensure equitable access for all students"
    ],
    type: "bullets"
  },
  {
    title: "Call to Action",
    content: [
      "🎓 Educators: Embrace continuous learning in digital skills",
      "🏛️ Policymakers: Fund programs and infrastructure",
      "👨‍👩‍👧‍👦 Parents: Support digital learning at home responsibly",
      "👧👦 Students: Stay curious, creative, and critical",
      "🌟 Together: Prepare the next generation for a digital-first world"
    ],
    type: "bullets"
  },
  {
    title: "Questions?",
    subtitle: "Thank you for your attention",
    content: null,
    type: "title"
  }
]

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    }
  }

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  const slide = slides[currentSlide]

  return (
    <main className={styles.main}>
      <div className={styles.presentation}>
        <div className={styles.slide}>
          {slide.type === 'title' ? (
            <div className={styles.titleSlide}>
              <h1 className={styles.mainTitle}>{slide.title}</h1>
              {slide.subtitle && <p className={styles.subtitle}>{slide.subtitle}</p>}
            </div>
          ) : (
            <>
              <h2 className={styles.slideTitle}>{slide.title}</h2>
              <div className={styles.content}>
                {slide.content?.map((item, index) => (
                  <div key={index} className={styles.bulletPoint}>
                    {item}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className={styles.controls}>
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className={styles.navButton}
          >
            ← Previous
          </button>

          <div className={styles.pagination}>
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`${styles.dot} ${index === currentSlide ? styles.activeDot : ''}`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className={styles.navButton}
          >
            Next →
          </button>
        </div>

        <div className={styles.slideCounter}>
          {currentSlide + 1} / {slides.length}
        </div>

        <div className={styles.keyboardHint}>
          Use ← → arrow keys to navigate
        </div>
      </div>
    </main>
  )
}
