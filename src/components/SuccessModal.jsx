import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Mail, Check, X, ArrowRight, ArrowLeft, Loader2, AlertCircle } from 'lucide-react'

export default function SuccessModal({
  isOpen,
  answers,
  submitStatus,
  emailConfig,
  onTriggerMailto,
  onClose,
}) {
  const [showNotification, setShowNotification] = useState(false)
  const [openEmailPreview, setOpenEmailPreview] = useState(false)

  useEffect(() => {
    if (isOpen) {
      // Show simulated notification after 1.5 seconds
      const timer = setTimeout(() => {
        setShowNotification(true)
      }, 1500)
      return () => clearTimeout(timer)
    } else {
      setShowNotification(false)
      setOpenEmailPreview(false)
    }
  }, [isOpen])

  if (!isOpen) return null

  // Function to render the submit status card
  const renderSubmitStatus = () => {
    switch (submitStatus) {
      case 'sending':
        return (
          <div className="w-full bg-[#fef3c8] border-2 border-black rounded-[8px] p-4 text-left shadow-[2px_2px_0px_0px_#0a0a0d] mb-6">
            <div className="flex items-center gap-3">
              <Loader2 className="w-5 h-5 text-black animate-spin" />
              <div>
                <h4 className="text-xs font-bold text-black uppercase">Sending Email</h4>
                <p className="text-[11px] text-neutral-600">Submitting responses to your email...</p>
              </div>
            </div>
            <div className="w-full h-2 bg-white border border-black rounded-full mt-3 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '90%' }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="h-full bg-[#a3e635]"
              />
            </div>
          </div>
        )

      case 'success':
        return (
          <div className="w-full bg-[#d2fae5] border-2 border-black rounded-[8px] p-4 text-left shadow-[2px_2px_0px_0px_#0a0a0d] mb-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-black text-[#a3e635] flex items-center justify-center border border-black shadow-[1px_1px_0px_0px_#0a0a0d]">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-black uppercase">Email Sent</h4>
                <p className="text-[11px] text-neutral-600">Responses delivered to your email inbox! (Check spam or look for a confirmation request if this was your first submit)</p>
              </div>
            </div>
          </div>
        )

      case 'error':
        return (
          <div className="w-full bg-[#f5d1fe] border-2 border-black rounded-[8px] p-4 text-left shadow-[2px_2px_0px_0px_#0a0a0d] mb-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-xs font-bold text-black uppercase">Submission Failed</h4>
                <p className="text-[11px] text-neutral-600 mb-2">Form submission API request failed. Open your email client below to send details manually:</p>
                <button
                  onClick={onTriggerMailto}
                  className="flex items-center gap-1.5 px-3 py-1.5 bg-[#a3e635] hover:bg-[#8fd324] text-black font-bold text-[10px] border border-black rounded-[4px] shadow-[1px_1px_0px_0px_#0a0a0d] cursor-pointer"
                >
                  <Mail className="w-3 h-3" />
                  Open Mail App & Send
                </button>
              </div>
            </div>
          </div>
        )

      case 'mailto':
      default:
        return (
          <div className="w-full bg-[#fae9ff] border-2 border-black rounded-[8px] p-4 text-left shadow-[2px_2px_0px_0px_#0a0a0d] mb-6">
            <div className="flex flex-col gap-2.5">
              <div>
                <h4 className="text-xs font-bold text-black uppercase mb-1">Send via Email Client</h4>
                <p className="text-[11px] text-neutral-600">Automated submission is not set up. Click below to launch your default mail app prefilled with details:</p>
              </div>
              <button
                onClick={onTriggerMailto}
                className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-[#a3e635] hover:bg-[#8fd324] text-black font-bold text-xs border-2 border-black rounded-[4px] shadow-[2px_2px_0px_0px_#0a0a0d] cursor-pointer active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#0a0a0d] transition-all"
              >
                <Mail className="w-4 h-4 text-black" />
                Launch Mail App & Send
              </button>
              <div className="border-t border-black/10 pt-2 text-[10px] text-neutral-500">
                Tip: You can automate this by clicking the <span className="font-bold">Gear icon</span> on the main form to enter your notification email address.
              </div>
            </div>
          </div>
        )
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Frosted Glass Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-md"
      />

      {/* Pop-up Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        transition={{ type: 'spring', duration: 0.5, bounce: 0.2 }}
        className="relative bg-white w-full max-w-md rounded-[16px] border-2 border-black shadow-[4px_4px_0px_0px_#0a0a0d] overflow-hidden z-10"
      >
        {/* Decorative Top Accent */}
        <div className="h-3 w-full bg-[#a3e635] border-b-2 border-black"></div>

        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close pop-up"
          className="absolute top-5 right-5 w-8 h-8 rounded-[4px] bg-white border border-black flex items-center justify-center text-black hover:bg-neutral-50 shadow-[1px_1px_0px_0px_#0a0a0d] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="p-8 text-center flex flex-col items-center">
          {/* Animated Success Circle Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', delay: 0.2, stiffness: 200 }}
            className="w-16 h-16 rounded-full bg-[#a3e635] border-2 border-black flex items-center justify-center text-black mb-6 shadow-[2px_2px_0px_0px_#0a0a0d]"
          >
            <Check className="w-8 h-8 stroke-[3]" />
          </motion.div>

          {/* Title */}
          <h2 className="text-2xl font-bold text-black tracking-tight mb-2">
            Thank you for sharing!
          </h2>

          {/* Subtext with SLA */}
          <p className="text-neutral-600 text-sm font-medium leading-relaxed max-w-[280px] sm:max-w-xs mb-6">
            We will reach out to you within <span className="font-bold text-black underline decoration-[#a3e635] decoration-2">24 hours</span>.
          </p>

          {/* Dynamic submit status alert */}
          {renderSubmitStatus()}

          {/* Action Trigger to Reset Form */}
          <button
            onClick={onClose}
            className="px-6 py-2 rounded-[4px] bg-white hover:bg-neutral-50 text-black font-bold text-sm border-2 border-black shadow-[2px_2px_0px_0px_#0a0a0d] transition-all cursor-pointer active:translate-x-[1px] active:translate-y-[1px] active:shadow-[1px_1px_0px_0px_#0a0a0d]"
          >
            Close & Reset Form
          </button>
        </div>

        {/* Dynamic Simulated Email Notification Pill */}
        <AnimatePresence>
          {showNotification && !openEmailPreview && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              onClick={() => setOpenEmailPreview(true)}
              className="absolute bottom-4 left-4 right-4 bg-white text-black rounded-[8px] p-3.5 flex items-center gap-3.5 border-2 border-black shadow-[3px_3px_0px_0px_#0a0a0d] hover:bg-neutral-50 transition-all cursor-pointer group"
            >
              <div className="w-10 h-10 rounded-[4px] bg-black border border-black flex items-center justify-center text-[#a3e635] shrink-0">
                <Mail className="w-5 h-5 animate-pulse" />
              </div>
              <div className="flex-1 min-w-0 text-left">
                <div className="flex justify-between items-center mb-0.5">
                  <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-wider">New Email</span>
                  <span className="text-[9px] text-neutral-400">Just Now</span>
                </div>
                <h4 className="text-xs font-bold truncate text-black">Enquiry Confirmation</h4>
                <p className="text-[10px] text-neutral-500 truncate">Hey {answers.name}, your enquiry has been registered...</p>
              </div>
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-0.5 transition-all" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Simulated Email Client View (Slide-Up Overlay) */}
        <AnimatePresence>
          {openEmailPreview && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="absolute inset-0 bg-white flex flex-col z-20"
            >
              {/* Email App Header */}
              <div className="bg-white border-b-2 border-black px-5 py-4 flex items-center justify-between shadow-sm">
                <button
                  onClick={() => setOpenEmailPreview(false)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-white border border-black text-xs font-bold text-black shadow-[1px_1px_0px_0px_#0a0a0d] hover:bg-neutral-50 hover:shadow-[2px_2px_0px_0px_#0a0a0d] transition-all cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back
                </button>
                <span className="text-xs font-bold text-black font-mono">Mail Inbox (1)</span>
                <button onClick={onClose} className="w-7 h-7 rounded-[4px] bg-white border border-black flex items-center justify-center text-black hover:bg-neutral-50 shadow-[1px_1px_0px_0px_#0a0a0d] transition-colors cursor-pointer">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Email Body Content */}
              <div className="flex-1 overflow-y-auto p-5 no-scrollbar">
                <div className="bg-white border-2 border-black rounded-[8px] p-5 shadow-[2px_2px_0px_0px_#0a0a0d]">
                  {/* Sender details */}
                  <div className="flex items-center gap-3 border-b border-neutral-200 pb-4 mb-4">
                    <div className="w-9 h-9 rounded-full bg-black text-[#a3e635] border border-black flex items-center justify-center font-bold text-sm shrink-0">
                      C
                    </div>
                    <div className="min-w-0">
                      <div className="flex justify-between items-baseline">
                        <h4 className="text-xs font-bold text-black">Customizer Team</h4>
                        <span className="text-[9px] font-medium text-neutral-400">12:30 PM</span>
                      </div>
                      <p className="text-[10px] text-neutral-400">To: {answers.email}</p>
                    </div>
                  </div>

                  {/* Message Subject */}
                  <h3 className="text-sm font-bold text-black mb-3">
                    📋 Onboarding Enquiry Confirmation - Setup Details
                  </h3>

                  {/* Mail Message */}
                  <div className="space-y-3 text-xs text-neutral-600 leading-relaxed">
                    <p>Hi <strong>{answers.name}</strong>,</p>
                    <p>
                      Thanks for reaching out! We have successfully registered your onboarding preferences. Here is a summary of the details you submitted:
                    </p>

                    {/* Receipt Details Box */}
                    <div className="bg-[#fae9ff] border-2 border-black rounded-[8px] p-3.5 my-4 space-y-2 font-mono text-[11px] text-black shadow-[2px_2px_0px_0px_#0a0a0d]">
                      <div className="flex justify-between">
                        <span className="text-neutral-500 font-bold">Full Name:</span>
                        <span className="font-bold text-black">{answers.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-500 font-bold">Email Address:</span>
                        <span className="font-bold text-black">{answers.email}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-500 font-bold">Service Needed:</span>
                        <span className="font-bold text-black">{answers.service}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-500 font-bold">Timeline:</span>
                        <span className="font-bold text-black">{answers.timeline}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-neutral-500 font-bold">Budget:</span>
                        <span className="font-bold text-black">{answers.budget}</span>
                      </div>
                    </div>

                    <p>
                      Our support representative is reviewing your details to tailor an optimal customization experience. You can expect a response via this email within the next <strong>24 hours</strong>.
                    </p>
                    <p className="pt-2 border-t border-neutral-200 text-[10px] text-neutral-400">
                      Best regards,<br />
                      The Customizer & Dashboard Team
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
