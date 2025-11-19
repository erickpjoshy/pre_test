import React from 'react'
import CheckOutPage from '../CheckOutPage'

export default async function CheckoutContainer({ params }: { params: { checkoutId: string } }) {
  // Await params if needed (for future-proofing and Next.js compliance)
  const awaitedParams = await params

  return (
    <div>
      <CheckOutPage checkoutId={awaitedParams.checkoutId} />
    </div>
  )
}