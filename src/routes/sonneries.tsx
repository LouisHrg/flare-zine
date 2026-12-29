import { createFileRoute } from '@tanstack/react-router'
import { RingtoneBoard } from '../ringtone-board'
import { Pill, ServeBand } from '../ui'

export const Route = createFileRoute('/sonneries')({ component: Ringtones })

function Ringtones() {
  return (
    <>
      <Pill as="h1" className="mb-4">Ringtones</Pill>
      <RingtoneBoard />
      <ServeBand />
    </>
  )
}
