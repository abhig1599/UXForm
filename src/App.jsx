import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Settings, X } from 'lucide-react'
import HeaderIllustration from './components/HeaderIllustration'
import FormStep from './components/FormStep'
import ProgressFooter from './components/ProgressFooter'
import SuccessModal from './components/SuccessModal'

export default function App() {
  // Form answers state
  const [answers, setAnswers] = useState({
    name: '',
    email: '',
    service: '',
    timeline: '',
    budget: '',
  })

  // State to track which step is active (0 to 3)
  const [activeStep, setActiveStep] = useState(0)

  // State for success modal visibility
  const [isSuccessOpen, setIsSuccessOpen] = useState(false)

  // --- Email Notification Settings ---
  // Default notification email where you want to receive forms.
  // Change this to your email address (e.g. 'hello@yourdomain.com').
  const DEFAULT_NOTIFICATION_EMAIL = 'your-email@example.com';

  const [emailConfig, setEmailConfig] = useState(() => {
    try {
      const saved = localStorage.getItem('onboarding_email_config')
      if (saved) {
        return JSON.parse(saved)
      }
    } catch (e) {
      console.error(e)
    }
    return {
      receiverEmail: DEFAULT_NOTIFICATION_EMAIL,
    }
  })

  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [tempEmail, setTempEmail] = useState(emailConfig.receiverEmail)

  // Sync temp values when config changes or panel opens
  useEffect(() => {
    if (isSettingsOpen) {
      setTempEmail(emailConfig.receiverEmail)
    }
  }, [isSettingsOpen, emailConfig])

  // Submission Status: 'idle' | 'sending' | 'success' | 'error' | 'mailto'
  const [submitStatus, setSubmitStatus] = useState('idle')

  const handleSaveConfig = (newConfig) => {
    setEmailConfig(newConfig)
    try {
      localStorage.setItem('onboarding_email_config', JSON.stringify(newConfig))
    } catch (e) {
      console.error(e)
    }
    setIsSettingsOpen(false)
  }

  // Submit to FormSubmit.co API or fallback to mailto
  const submitForm = async (currentAnswers) => {
    const destination = emailConfig.receiverEmail.trim()
    if (!destination || destination === 'your-email@example.com') {
      setSubmitStatus('mailto')
      return
    }

    setSubmitStatus('sending')
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${destination}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({
          "Subject": `New Onboarding Submission from ${currentAnswers.name}`,
          "Client Name": currentAnswers.name,
          "Client Email": currentAnswers.email,
          "Service Requested": currentAnswers.service,
          "Timeline": currentAnswers.timeline,
          "Budget": currentAnswers.budget,
          "_honey": "", // Honeypot spam protection
          "_captcha": "false" // Disable captcha for smooth API submission
        }),
      })
      if (response.ok) {
        setSubmitStatus('success')
      } else {
        setSubmitStatus('error')
      }
    } catch (err) {
      console.error('Submission error:', err)
      setSubmitStatus('error')
    }
  }

  const handleTriggerMailto = () => {
    const subject = encodeURIComponent(`New Onboarding Enquiry from ${answers.name}`)
    const body = encodeURIComponent(
`Hi,

Here is a new onboarding enquiry submission:

- Full Name: ${answers.name}
- Email Address: ${answers.email}
- Service Needed: ${answers.service}
- Timeline: ${answers.timeline}
- Budget: ${answers.budget}

Sent from Onboarding Customizer.`
    )
    window.location.href = `mailto:${emailConfig.receiverEmail}?subject=${subject}&body=${body}`
  }


  // Array containing the onboarding steps metadata
  const steps = [
    {
      key: 'name',
      title: 'Full Name',
      iconType: 'user',
      placeholder: 'Enter your Full name',
    },
    {
      key: 'email',
      title: 'Email Address',
      iconType: 'email',
      placeholder: 'Enter your email address',
    },
    {
      key: 'service',
      title: 'Which service are you interested in?',
      iconType: 'cart',
      placeholder: '',
      options: ['UI/UX Design', 'Web Dev', 'Marketing', 'Consulting']
    },
    {
      key: 'timelineBudget',
      title: 'Timeline / Budget',
      iconType: 'dollar',
      placeholder: '',
      // Ticks for timeline and budget sliders
      timelineTicks: ['<1 mo', '1-3 mos', '3-6 mos', '6+ mos'],
      budgetTicks: ['<$5K', '$5K-$15K', '$15K-$30K', '$30K-$60K', '$60K+']
    },
  ]

  // Update form answers
  const handleAnswerChange = (key, value) => {
    if (key === 'timelineBudget') {
      setAnswers((prev) => ({
        ...prev,
        timeline: value.timeline,
        budget: value.budget,
      }))
    } else {
      setAnswers((prev) => ({
        ...prev,
        [key]: value,
      }))
    }
  }

  // Calculate completed count
  const completedCount = steps.filter(step => {
    if (step.key === 'timelineBudget') {
      return answers.timeline !== '' && answers.budget !== '';
    }
    return answers[step.key] !== '';
  }).length

  // Advance to next step
  const handleNextStep = () => {
    // Only advance if there's a next step
    if (activeStep < steps.length - 1) {
      // Find the next incomplete step or just increment
      setActiveStep((prev) => prev + 1)
    }
  }

  // Handle click on completed steps to go back and edit
  const handleStepSelect = (index) => {
    // Only allow selecting steps that have been reached or completed
    if (index <= completedCount) {
      setActiveStep(index)
    }
  }

  // Handle form finalization
  const handleFinish = () => {
    setIsSuccessOpen(true)
    submitForm(answers)
  }

  // Reset form to test again
  const handleReset = () => {
    setAnswers({
      name: '',
      email: '',
      service: '',
      timeline: '',
      budget: '',
    })
    setActiveStep(0)
    setIsSuccessOpen(false)
    setSubmitStatus('idle')
  }

  return (
    <main className="w-full flex-1 flex flex-col justify-center items-center p-4 sm:p-6 select-none relative z-10">

      {/* Decorative Page Background Gradients for Premium Feel */}
      <div className="absolute top-[10%] left-[5%] w-[350px] h-[350px] bg-sky-200/40 rounded-full filter blur-[80px] pointer-events-none -z-10 animate-pulse duration-[6s]"></div>
      <div className="absolute bottom-[10%] right-[5%] w-[380px] h-[380px] bg-emerald-100/30 rounded-full filter blur-[90px] pointer-events-none -z-10 animate-pulse duration-[8s]"></div>

      {/* Main Card Container with increased desktop/tab width */}
      <div className="bg-white w-full max-w-[420px] sm:max-w-[520px] rounded-[16px] border-2 border-black shadow-[4px_4px_0px_0px_#0a0a0d] overflow-hidden flex flex-col">

        {/* Top Header Vector Illustration */}
        <HeaderIllustration />

        {/* Card Body with relative positioning for settings overlay */}
        <div className="p-6 sm:p-7 flex-1 flex flex-col bg-white relative">

          {/* Settings Overlay Drawer */}
          <AnimatePresence>
            {isSettingsOpen && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="absolute inset-0 bg-white z-20 p-6 sm:p-7 flex flex-col rounded-[14px]"
              >
                {/* Header */}
                <div className="flex justify-between items-center mb-4 border-b border-black pb-3">
                  <h2 className="text-lg font-bold text-black flex items-center gap-2">
                    <Settings className="w-5 h-5 text-[#a3e635] stroke-[2.5]" />
                    Email Settings
                  </h2>
                  <button
                    onClick={() => setIsSettingsOpen(false)}
                    className="w-7 h-7 rounded-[4px] bg-white border border-black flex items-center justify-center text-black hover:bg-neutral-50 shadow-[1px_1px_0px_0px_#0a0a0d] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Explanation Card */}
                <div className="bg-[#fef3c8] border border-black rounded-[4px] p-3 text-[11px] font-medium text-neutral-800 leading-relaxed mb-4 shadow-[1px_1px_0px_0px_#0a0a0d]">
                  <p className="font-bold text-black mb-1">How does email delivery work?</p>
                  Set your notification email below. The first time you submit, you will receive an activation email from FormSubmit. Once activated, all future forms will go straight to your email. Without configuring this, it falls back to your local email app (`mailto:`).
                </div>

                {/* Settings Form */}
                <div className="flex-1 flex flex-col gap-4 overflow-y-auto pr-1">
                  <div>
                    <label className="block text-xs font-bold text-black uppercase mb-1.5">
                      Destination Email
                    </label>
                    <input
                      type="email"
                      value={tempEmail}
                      onChange={(e) => setTempEmail(e.target.value)}
                      placeholder="your-email@example.com"
                      className="w-full bg-white border border-[#737373] rounded-[4px] py-2.5 px-3.5 text-sm font-medium text-black focus:border-black focus:ring-1 focus:ring-black outline-none"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="border-t border-black/10 pt-4 mt-4 flex justify-end gap-3">
                  <button
                    onClick={() => setIsSettingsOpen(false)}
                    className="px-4 py-2 rounded-[4px] bg-white text-black font-bold text-xs border border-black shadow-[1px_1px_0px_0px_#0a0a0d] hover:bg-neutral-50 hover:shadow-[2px_2px_0px_0px_#0a0a0d] transition-all cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={() => handleSaveConfig({ receiverEmail: tempEmail })}
                    className="px-4 py-2 rounded-[4px] bg-[#a3e635] text-black font-bold text-xs border border-black shadow-[1px_1px_0px_0px_#0a0a0d] hover:bg-[#8fd324] hover:shadow-[2px_2px_0px_0px_#0a0a0d] transition-all cursor-pointer"
                  >
                    Save Settings
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Main Title Section */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3.5">
              <span className="bg-white text-black text-xs font-bold px-3.5 py-1.5 rounded-full border border-[#171717] shadow-[1px_1px_0px_0px_#0a0a0d]">
                Onboarding
              </span>
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="w-8 h-8 rounded-[4px] bg-white border border-black flex items-center justify-center text-black hover:bg-neutral-50 shadow-[1px_1px_0px_0px_#0a0a0d] cursor-pointer transition-all active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
                title="Email Settings"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-black tracking-tight leading-[1.3]">
              A few quick questions to customize your experience.
            </h1>
          </div>

          {/* Form Questions List */}
          <div className="flex-1 flex flex-col gap-2.5 min-h-[300px]">
            {steps.map((step, idx) => {
              const isCompleted = step.key === 'timelineBudget' 
                ? (answers.timeline !== '' && answers.budget !== '')
                : answers[step.key] !== ''
              const stepValue = step.key === 'timelineBudget'
                ? { timeline: answers.timeline, budget: answers.budget }
                : answers[step.key]

              return (
                <FormStep
                  key={step.key}
                  index={idx}
                  activeStep={activeStep}
                  title={step.title}
                  iconType={step.iconType}
                  isCompleted={isCompleted}
                  value={stepValue}
                  placeholder={step.placeholder}
                  options={step.options}
                  timelineTicks={step.timelineTicks}
                  budgetTicks={step.budgetTicks}
                  onChange={(val) => handleAnswerChange(step.key, val)}
                  onNext={handleNextStep}
                  onStepSelect={handleStepSelect}
                />
              )
            })}
          </div>

          {/* Bottom Progress Tracker and Submit Button */}
          <ProgressFooter
            completedCount={completedCount}
            totalSteps={steps.length}
            activeStep={activeStep}
            onFinish={handleFinish}
          />

        </div>
      </div>

      {/* Final Pop-up / simulated mail inbox preview */}
      <SuccessModal
        isOpen={isSuccessOpen}
        answers={answers}
        submitStatus={submitStatus}
        emailConfig={emailConfig}
        onTriggerMailto={handleTriggerMailto}
        onClose={handleReset}
      />

    </main>
  )
}
