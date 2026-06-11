'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface MembershipOffer {
  id: string
  duration: string
  durationAr: string
  oldPrice: number
  newPrice: number
  benefits: string
  benefitsAr: string
  invitationType?: string
  highlight?: boolean
}

const offers: MembershipOffer[] = [
  {
    id: 1,
    duration: '1 Month',
    durationAr: 'شهرين',
    oldPrice: 1400,
    newPrice: 1200,
    benefits: '1 week free',
    benefitsAr: 'اسبوع فريز',
    highlight: false,
  },
  {
    id: 2,
    duration: '3 Months',
    durationAr: '3 اشهر',
    oldPrice: 1950,
    newPrice: 1650,
    benefits: 'INVITATION 1 - 1 week free',
    benefitsAr: 'INVITATION 1 - اسبوع فريز',
    highlight: false,
  },
  {
    id: 3,
    duration: '6 Months',
    durationAr: '6 اشهر',
    oldPrice: 3600,
    newPrice: 1850,
    benefits: 'INVITATION 4 - 3 weeks free',
    benefitsAr: 'INVITATION 4 - 3 اسابع فريز',
    highlight: false,
  },
  {
    id: 4,
    duration: '1 Year',
    durationAr: 'سنة',
    oldPrice: 6000,
    newPrice: 3800,
    benefits: 'INVITATION 8 - 4 weeks free',
    benefitsAr: 'INVITATION 8 - 4 اسابع فريز',
    highlight: true,
  },
]

export function MembershipCard() {
  const [clientName, setClientName] = useState('Client Name')

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-2">
      {/* A4 Landscape Card Container - 1131x900px */}
      <div
        className="relative w-full overflow-hidden rounded-xl shadow-2xl"
        style={{
          width: '1131px',
          height: '500px',
          backgroundImage: 'url(/gym-background.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
        }}
      >
        {/* Enhanced overlay with gradient blend */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/65 to-background/25 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/50 to-background/75" />

        {/* Content */}
        <div className="relative flex flex-col p-6">
          {/* Top Header - Logo Right, Info Left */}
          <div className="flex items-start justify-between mb-6">
            {/* Left - Client Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-2 flex-1"
            >
              {/* Client Name Section */}
              <div className="space-y-1">
                <p className="text-xs uppercase tracking-wider text-muted-foreground">
                  Client
                </p>
                <h1 className="text-6xl font-bold text-foreground">
                  {clientName}
                </h1>
              </div>

              {/* Main Title with Different Color */}
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-accent leading-tight">
                  Old Clients Offers
                </h1>
                <p className="mt-1 text-xs text-muted-foreground">
                  عروض خاصة للعملاء القدامي
                </p>
              </div>
            </motion.div>

            {/* Right - Logo */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-shrink-0 ml-4"
            >
              <img
                src="/my-gym-logo.png"
                alt="My Gym Logo"
                className="h-32 w-32 object-contain"
              />
            </motion.div>
          </div>

          {/* Cards Grid - 4 columns in one row */}
          <div className="grid grid-cols-4 gap-3 flex-1">
            {offers.map((offer, index) => (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group"
              >
                <div
                  className={`relative h-full rounded-lg border transition-all duration-300 ${
                    offer.highlight
                      ? 'border-primary/60 bg-gradient-to-br from-card via-card/80 to-card/50 shadow-lg shadow-primary/20'
                      : 'border-border bg-card/80 backdrop-blur-sm shadow-md'
                  }`}
                >
                  {/* Highlight Badge for 1 Year */}
                  {offer.highlight && (
                    <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-10">
                      <div className="rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground shadow-lg">
                        BEST VALUE
                      </div>
                    </div>
                  )}

                  {/* Content */}
                  <div className="flex flex-col gap-1 p-3 items-center text-center">
                    {/* Duration Section */}
                    <div className="space-y-3">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Duration
                      </p>
                      <h3 className="text-sm font-bold text-foreground">
                        {offer.durationAr}
                      </h3>
                      <p className="text-xs text-muted-foreground">
                        {offer.duration}
                      </p>
                    </div>

                    {/* Price Section */}
                    <div className="space-y-0.5">
                      <div className="flex items-baseline gap-1">
                        <span className="text-xl font-bold text-primary">
                          {offer.newPrice}
                        </span>
                        <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                          ج.م
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground line-through opacity-60">
                        {offer.oldPrice} ج.م
                      </p>
                    </div>

                    {/* Divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />

                    {/* Benefits Section */}
                    <div className="space-y-0.5 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-primary line-clamp-2">
                        {offer.benefits}
                      </p>
                      <p className="text-xs text-muted-foreground line-clamp-2">
                        {offer.benefitsAr}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Footer Info */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-4 text-left"
          >
            <p className="text-xs uppercase tracking-widest text-muted-foreground">
              PREMIUM OFFERS
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
