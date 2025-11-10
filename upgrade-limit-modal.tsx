"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { StripeCheckout } from "@/components/stripe-checkout"
import { X, Zap, Lock } from "lucide-react"
import { SUBSCRIPTION_PLANS } from "@/lib/products"

interface UpgradeLimitModalProps {
  currentPlanId: string
  limitType: "videos" | "duration" | "quality"
  onClose: () => void
}

export function UpgradeLimitModal({ currentPlanId, limitType, onClose }: UpgradeLimitModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly")

  const currentPlan = SUBSCRIPTION_PLANS.find((p) => p.id === currentPlanId)

  const getUpgradeSuggestions = () => {
    return SUBSCRIPTION_PLANS.filter((p) => {
      if (limitType === "videos") return p.videosPerMonth > (currentPlan?.videosPerMonth || 0)
      if (limitType === "duration") return p.maxDurationMinutes > (currentPlan?.maxDurationMinutes || 0)
      if (limitType === "quality") return p.videoQuality !== currentPlan?.videoQuality
      return true
    })
  }

  const limitMessages = {
    videos: "You've reached your monthly video generation limit",
    duration: "This video exceeds your plan's maximum duration",
    quality: "Higher video quality requires an upgraded plan",
  }

  const upgradeSuggestions = getUpgradeSuggestions()

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-background border border-border/40 rounded-xl max-w-md w-full shadow-2xl">
        <div className="flex items-center justify-between p-6 border-b border-border/40">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5 text-accent" />
            <h2 className="text-xl font-bold">Upgrade Your Plan</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
            <X className="w-4 h-4" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Limit Message */}
          <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
            <p className="text-sm text-accent font-medium flex items-start gap-3">
              <Zap className="w-4 h-4 mt-0.5 flex-shrink-0" />
              {limitMessages[limitType]}
            </p>
          </div>

          {/* Current Plan Info */}
          <div className="bg-card/50 border border-border/40 rounded-lg p-4">
            <p className="text-xs text-muted-foreground mb-1">Current Plan</p>
            <p className="font-semibold">{currentPlan?.name}</p>
            <p className="text-sm text-muted-foreground mt-2">
              {limitType === "videos" && `${currentPlan?.videosPerMonth} videos/month`}
              {limitType === "duration" && `Max ${currentPlan?.maxDurationMinutes} minutes`}
              {limitType === "quality" && `${currentPlan?.videoQuality} quality`}
            </p>
          </div>

          {/* Upgrade Options */}
          <div className="space-y-3">
            <p className="text-sm font-semibold text-muted-foreground">Upgrade Options</p>
            {upgradeSuggestions.map((plan) => (
              <button
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={`w-full p-3 rounded-lg border transition-all text-left ${
                  selectedPlan === plan.id
                    ? "border-accent bg-accent/10"
                    : "border-border/40 bg-card/50 hover:border-accent/50"
                }`}
              >
                <div className="font-semibold text-sm">{plan.name}</div>
                <div className="text-xs text-muted-foreground mt-1">
                  {limitType === "videos" && `${plan.videosPerMonth} videos/month`}
                  {limitType === "duration" && `Max ${plan.maxDurationMinutes} minutes`}
                  {limitType === "quality" && `${plan.videoQuality} quality`}
                </div>
              </button>
            ))}
          </div>

          {/* Billing Period Toggle */}
          <div className="flex gap-2 bg-card/50 p-2 rounded-lg">
            <button
              onClick={() => setBillingPeriod("monthly")}
              className={`flex-1 py-2 rounded text-sm font-medium transition-all ${
                billingPeriod === "monthly"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod("yearly")}
              className={`flex-1 py-2 rounded text-sm font-medium transition-all ${
                billingPeriod === "yearly"
                  ? "bg-accent text-accent-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Yearly
            </button>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Cancel
            </Button>
            <Button
              onClick={() => selectedPlan && setSelectedPlan(selectedPlan)}
              disabled={!selectedPlan}
              className="flex-1"
            >
              Continue to Checkout
            </Button>
          </div>
        </div>

        {selectedPlan && (
          <StripeCheckout
            planId={selectedPlan}
            billingPeriod={billingPeriod}
            onClose={() => {
              setSelectedPlan(null)
              onClose()
            }}
          />
        )}
      </div>
    </div>
  )
}
