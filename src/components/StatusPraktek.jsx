import { useStatus } from '../lib/jadwal.js'

const TITIK = { buka: 'bg-accent', nanti: 'bg-lampu', tutup: 'bg-red-400' }

/** Status buka/tutup langsung. `gelap` = untuk latar navy. */
export default function StatusPraktek({ gelap = false, className = '' }) {
  const { kondisi, label, detail } = useStatus()
  return (
    <p className={`flex items-baseline gap-2.5 ${gelap ? 'text-white/80' : 'text-muted'} ${className}`}>
      <span
        aria-hidden="true"
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${TITIK[kondisi]} ${
          kondisi === 'buka' ? 'animate-pulse-ring' : ''
        }`}
      />
      <span>
        <strong className={`font-semibold ${gelap ? 'text-white' : 'text-primary'}`}>{label}</strong>,{' '}
        {detail}
      </span>
    </p>
  )
}
