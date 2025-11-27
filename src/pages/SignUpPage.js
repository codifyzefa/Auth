// src/pages/SignUpPage.js
import React from "react";
import { SignUp } from "@clerk/clerk-react";
import { Shield, Sparkles, Check } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-cyan-50 p-6 flex items-center justify-center">
      {/* Background gradient shapes */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-emerald-200/30 to-cyan-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-blue-200/30 to-purple-200/30 rounded-full blur-3xl"></div>
      </div>

      {/* Main Content Centered */}
      <div className="max-w-6xl w-full mx-auto relative">
        <div className="grid md:grid-cols-2 gap-12 items-center justify-center">
          
          {/* LEFT — Text + Features Section */}
          <div className="space-y-6">
            <div className="space-y-3">
              <h1 className="text-4xl md:text-5xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-emerald-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
                  Create your account
                </span>
                <br />
                <span className="text-slate-900">Start your journey today</span>
              </h1>
              <p className="text-base md:text-lg text-slate-600 leading-relaxed">
                Register in seconds — fast, secure, and built for modern applications.
              </p>
            </div>

            <div className="space-y-3">
              {[
                { icon: Shield, title: "Bank-Grade Security", desc: "Your account stays encrypted & safe" },
                { icon: Sparkles, title: "Instant Setup", desc: "Sign up and access your dashboard immediately" },
                { icon: Check, title: "Grow Seamlessly", desc: "Upgrade anytime as your usage scales" }
              ].map((i, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-slate-200 hover:border-emerald-200 hover:shadow-md transition-all duration-200">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-100 to-cyan-100 flex items-center justify-center">
                    <i.icon className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">{i.title}</h3>
                    <p className="text-sm text-slate-600">{i.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Mini feature highlight */}
            <div className="pt-4 border-t border-slate-200">
              <p className="text-xs text-slate-500 mb-2">Your account includes:</p>
              <div className="grid grid-cols-2 gap-2">
                {["Cloud Profile", "Secure Sessions", "API Access", "Future Upgrades"].map((f, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <div className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span className="text-xs text-slate-600">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Clerk SignUp UI */}
          <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 p-8 max-w-md w-full mx-auto backdrop-blur-sm">
            <SignUp
              path="/sign-up"
              routing="path"
              signInUrl="/sign-in"
              afterSignUpUrl="/dashboard"
              appearance={{
                elements: {
                  card: "bg-transparent shadow-none w-full",
                  headerTitle: "text-3xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent",
                  headerSubtitle: "text-slate-500",

                  socialButtonsBlockButton: "border-2 border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl py-3 transition-all",
                  socialButtonsBlockButtonText: "font-medium",

                  dividerLine: "bg-slate-200",
                  dividerText: "text-slate-400 text-sm",

                  formFieldLabel: "text-sm font-semibold text-slate-700",
                  formFieldInput: "border-2 border-slate-200 rounded-xl px-4 py-3 focus:border-emerald-500 focus:ring-emerald-500/20 transition-all",

                  formButtonPrimary: "bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white font-semibold rounded-xl py-3.5 shadow-md transition-all hover:shadow-lg",

                  footerActionText: "text-sm text-slate-600",
                  footerActionLink: "text-emerald-600 hover:text-emerald-700 font-semibold",
                },
                layout: {
                  socialButtonsPlacement: "top",
                  socialButtonsVariant: "blockButton",
                }
              }}
            />
          </div>

        </div>
      </div>
    </div>
  );
}
