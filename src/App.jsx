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
  const [activeStep, setActiveStep] = useState(0);
  // Timer to enforce a 5-minute submission window
  const [formStartTime, setFormStartTime] = useState(Date.now());
  const [timeExpired, setTimeExpired] = useState(false);
  // Start timer when component mounts / first step is shown
  useEffect(() => {
    const timer = setInterval(() => {
      if (Date.now() - formStartTime > 5 * 60 * 1000) {
        setTimeExpired(true);
        clearInterval(timer);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [formStartTime]);

  // State for success modal visibility
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);


  // --- EmailJS Configuration ---
  const EMAILJS_SERVICE_ID = 'service_1k5mh0o';
  const EMAILJS_TEMPLATE_ID = 'template_ixggxfm';
  const EMAILJS_PUBLIC_KEY = 'i5Kt1NleFVcmN_DBS';
  const FALLBACK_RECEIVER_EMAIL = 'abhiguleria1599@gmail.com';



  // Submission Status: 'idle' | 'sending' | 'success' | 'error' | 'mailto'
  const [submitStatus, setSubmitStatus] = useState('idle')

  // Submit to EmailJS API or fallback to mailto
  const submitForm = async (currentAnswers) => {
    // Cool‑down: prevent another submit from the same client within 5 minutes
    const lastSubmit = Number(localStorage.getItem('lastSubmitTime') || 0);
    if (Date.now() - lastSubmit < 5 * 60 * 1000) {
      setSubmitStatus('error');
      alert('You can only submit once every 5 minutes. Please wait before trying again.');
      return;
    }
    // Abort if time limit exceeded
    if (timeExpired) {
      setSubmitStatus('error');
      alert('Time limit of 5 minutes exceeded. Please restart the form.');
      return;
    }

    // If EmailJS settings are not configured, fallback to mailto
    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setSubmitStatus('mailto')
      return
    }

    setSubmitStatus('sending')
    try {
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: EMAILJS_SERVICE_ID,
          template_id: EMAILJS_TEMPLATE_ID,
          user_id: EMAILJS_PUBLIC_KEY,
          template_params: {
            name: currentAnswers.name,
            email: currentAnswers.email,
            service: currentAnswers.service,
            timeline: currentAnswers.timeline,
            budget: currentAnswers.budget,
          },
        }),
      })
      if (response.ok) {
        setSubmitStatus('success');
        // Record successful submit timestamp for cooldown
        localStorage.setItem('lastSubmitTime', Date.now().toString());
      } else {
        const errorText = await response.text()
        console.error('EmailJS Error:', errorText)
        setSubmitStatus('error')
      }
    } catch (err) {
      console.error('EmailJS Submission error:', err)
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
    window.location.href = `mailto:${FALLBACK_RECEIVER_EMAIL}?subject=${subject}&body=${body}`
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
    if (timeExpired) {
      alert('Time limit exceeded. Please restart the form.');
      return;
    }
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
    setFormStartTime(Date.now());
    setTimeExpired(false);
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

        {/* Card Body */}
        <div className="p-6 sm:p-7 flex-1 flex flex-col bg-white">

          {/* Main Title Section */}
          <div className="mb-6">
            <div className="flex mb-3.5">
              <span className="bg-white text-black text-xs font-bold px-3.5 py-1.5 rounded-full border border-[#171717] shadow-[1px_1px_0px_0px_#0a0a0d]">
                Onboarding
              </span>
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
          {timeExpired && (
            <p className="text-red-600 mt-2 text-sm">Time limit of 5 minutes exceeded. Please restart.</p>
          )}



        </div>
      </div>

      {/* Final Pop-up / simulated mail inbox preview */}
      <SuccessModal
        isOpen={isSuccessOpen}
        answers={answers}
        submitStatus={submitStatus}
        onTriggerMailto={handleTriggerMailto}
        onClose={handleReset}
      />

    </main>
  )
}
