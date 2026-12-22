'use client'

import { ReactNode, useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import ServiceModal from './ServiceModal'

interface ServiceCardProps {
  index: number
  title: string
  description: string
  details: string[]
  extendedDetails: string[]
  icon: ReactNode
  image: string
}

export default function ServiceCard({
  index,
  title,
  description,
  details,
  extendedDetails,
  icon,
  image,
}: ServiceCardProps) {
  const [hovered, setHovered] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  return (
    <>
      <div
        className="relative group border border-dark-400 bg-dark-200 transition-all duration-500 hover:border-gold/50 cursor-default"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Image: every card uses the same 16:10 frame, photos are cropped to fit */}
        <div className="relative">
          <div className="relative aspect-[16/10] overflow-hidden bg-dark">
            {imageFailed ? (
              <div
                className="absolute inset-0 flex items-center justify-center text-gold/25"
                style={{
                  backgroundImage: `
                    linear-gradient(rgba(201,168,76,0.07) 1px, transparent 1px),
                    linear-gradient(90deg, rgba(201,168,76,0.07) 1px, transparent 1px)
                  `,
                  backgroundSize: '28px 28px',
                }}
              >
                <div className="scale-[3]">{icon}</div>
              </div>
            ) : (
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover saturate-[0.85] transition-transform duration-700 ease-out group-hover:scale-105"
                onError={() => setImageFailed(true)}
              />
            )}

            {/* Scrim keeps the number readable on any photo */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/10 to-dark/60" />

            {/* Index */}
            <div
              className="absolute top-4 start-6 text-gold"
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '3.25rem',
                lineHeight: 1,
                textShadow: '0 2px 12px rgba(0,0,0,0.6)',
              }}
            >
              {String(index).padStart(2, '0')}
            </div>
          </div>

          {/* Icon: sits on the image edge */}
          <div
            className="absolute -bottom-6 start-6 z-10 flex h-12 w-12 items-center justify-center border border-gold/60 bg-dark-200 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-dark"
            aria-hidden="true"
          >
            {icon}
          </div>
        </div>

        {/* Corner accents */}
        <div
          className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 transition-all duration-500"
          style={{ borderColor: hovered ? 'var(--gold)' : 'transparent' }}
        />
        <div
          className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 transition-all duration-500"
          style={{ borderColor: hovered ? 'var(--gold)' : 'transparent' }}
        />

        <div className="p-8 pt-10">
          {/* Title */}
          <h3
            className="text-offwhite text-xl mb-3 transition-colors duration-300 group-hover:text-gold"
            style={{ fontFamily: 'var(--font-heading)', letterSpacing: '0.05em', fontSize: '1.4rem' }}
          >
            {title}
          </h3>

          {/* Description */}
          <p className="text-offwhite/50 text-sm leading-relaxed mb-6">{description}</p>

          {/* Details list */}
          <ul className="space-y-2">
            {details.map((detail) => (
              <li key={detail} className="flex items-center gap-2 text-xs text-offwhite/40">
                <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                {detail}
              </li>
            ))}
          </ul>
        </div>

        {/* Arrow, clickable */}
        <button
          onClick={() => setModalOpen(true)}
          className="absolute bottom-6 end-6 transition-all duration-300 cursor-pointer hover:scale-110"
          style={{
            opacity: hovered ? 1 : 0,
            transform: hovered ? 'translate(0, 0)' : 'translate(-4px, 4px)',
            color: 'var(--gold)',
          }}
          aria-label={`More about ${title}`}
        >
          <ArrowUpRight size={18} />
        </button>
      </div>

      {/* Modal */}
      {modalOpen && (
        <ServiceModal
          title={title}
          description={description}
          extendedDetails={extendedDetails}
          icon={icon}
          onClose={() => setModalOpen(false)}
        />
      )}
    </>
  )
}
