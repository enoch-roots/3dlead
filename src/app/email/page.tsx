"use client";

import { useState } from "react";
import EmailCapture from "@/components/EmailCapture";

export default function EmailCapturePage() {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="min-h-screen relative overflow-hidden bg-brand-950">
      {/* Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-brand-900 via-brand-950 to-brand-900" />
      <div className="fixed inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(83,44,151,0.12)_25%,transparent_50%,rgba(99,99,216,0.08)_75%,transparent_100%)]" />

      {/* Ambient glows */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(99,99,216,0.2)_0%,transparent_60%)] pointer-events-none" />
      <div className="fixed top-1/3 -left-40 w-[500px] h-[600px] bg-[radial-gradient(ellipse_at_center,rgba(83,44,151,0.25)_0%,transparent_60%)] pointer-events-none blur-2xl" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-lg">
          {/* Main capture form */}
          <EmailCapture
            headline="Sleep Better Every Night"
            subheadline="Be first to experience the future of restorative sleep"
            buttonText="Get Early Access"
            redirectToSurvey={true}
          />

          {/* Modal trigger example */}
          <div className="mt-12 text-center">
            <p className="text-brand-300 mb-4">Or try the modal version:</p>
            <button
              onClick={() => setShowModal(true)}
              className="px-6 py-3 rounded-xl font-semibold text-brand-300 border border-brand-400/30 hover:bg-brand-800/50 hover:text-white transition-all"
            >
              Open Modal Example
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-brand-950/80 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          />

          {/* Modal content */}
          <div className="relative w-full max-w-md animate-scale-in">
            {/* Outer card wrapper */}
            <div className="relative rounded-3xl overflow-hidden
              bg-gradient-to-b from-brand-800/80 to-brand-900/70
              border border-white/10
              shadow-[0_8px_60px_rgba(0,0,0,0.5),0_0_40px_rgba(99,99,216,0.15)]
              backdrop-blur-xl p-6">
              
              {/* Top highlight */}
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-400/40 to-transparent" />
              
              {/* Close button */}
              <button
                onClick={() => setShowModal(false)}
                className="absolute top-4 right-4 p-2 rounded-xl text-brand-300 hover:text-white hover:bg-brand-700/50 transition-all"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <EmailCapture
                headline="Don't Miss Out"
                subheadline="Join thousands waiting for launch"
                buttonText="Reserve My Spot"
                badgeText="Spots Filling Fast"
                onSuccess={() => {
                  // Modal will close when redirecting to survey
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

