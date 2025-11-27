// src/pages/SignInPage.js
import React from "react";
import { SignIn } from "@clerk/clerk-react";
import { Shield, Sparkles, Check } from "lucide-react";

export default function SignInPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50 p-6 flex items-center justify-center">
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-200/30 to-cyan-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-200/30 to-purple-200/30 rounded-full blur-3xl"></div>
      </div>

      {/* Main content centered */}
      <div className="max-w-6xl w-full mx-auto relative">
        <div className="grid md:grid-cols-2 gap-12 items-center justify-center">
          {/* Left side - Info */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-emerald-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Welcome back,
                </span>
                <br />
                <span className="text-slate-900">sign in securely</span>
              </h1>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                Access your account with enterprise-grade security and a smooth
                sign-in experience. Continue where you left off.
              </p>
            </div>

            <div className="space-y-3">
              {[
                {
                  icon: Shield,
                  title: "Protected Sessions",
                  desc: "Every login is encrypted and secured.",
                },
                {
                  icon: Sparkles,
                  title: "One-click Sign In",
                  desc: "Use Google, GitHub or LinkedIn instantly.",
                },
                {
                  icon: Check,
                  title: "Always in Sync",
                  desc: "Your data stays consistent across devices.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-slate-200 hover:border-emerald-200 hover:shadow-md transition-all duration-200"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-cyan-100 flex items-center justify-center">
                    <item.icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Small feature list – kept compact so no scroll */}
            <div className="pt-4 border-t border-slate-200">
              <p className="text-xs text-slate-500 mb-2">
                When you sign in, you get:
              </p>
              <div className="grid grid-cols-2 gap-2">
                {[
                  "Secure Account Access",
                  "Synced Preferences",
                  "Fast Support",
                  "Real-time Activity",
                ].map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-2">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span className="text-xs text-slate-600">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right side - Clerk SignIn */}
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 p-8 backdrop-blur-sm max-w-md w-full mx-auto">
            <SignIn
              path="/sign-in"
              routing="path"
              signUpUrl="/sign-up"
              afterSignInUrl="/dashboard"
              appearance={{
                elements: {
                  rootBox: "w-full",
                  card: "bg-transparent shadow-none w-full",

                  headerTitle:
                    "text-3xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent",
                  headerSubtitle: "text-slate-500",

                  socialButtonsBlockButton:
                    "border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl py-3 transition-all duration-200",
                  socialButtonsBlockButtonText: "font-medium",

                  dividerLine: "bg-slate-200",
                  dividerText: "text-slate-400 text-sm",

                  formFieldLabel: "text-sm font-semibold text-slate-700",
                  formFieldInput:
                    "border-2 border-slate-200 rounded-xl px-4 py-3 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200",

                  formButtonPrimary:
                    "bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold rounded-xl py-3.5 shadow-lg shadow-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/40 transition-all duration-200",

                  footerActionText: "text-sm text-slate-600",
                  footerActionLink:
                    "text-emerald-600 hover:text-emerald-700 font-semibold",

                  formFieldInputShowPasswordButton:
                    "text-slate-400 hover:text-slate-600",
                  identityPreviewText: "text-sm text-slate-700",
                  identityPreviewEditButton:
                    "text-emerald-600 hover:text-emerald-700",
                },
                layout: {
                  socialButtonsPlacement: "top",
                  socialButtonsVariant: "blockButton",
                },
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
