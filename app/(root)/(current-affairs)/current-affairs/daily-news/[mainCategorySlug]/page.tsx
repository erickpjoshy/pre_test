// app/.../page.tsx
import React from 'react'
import DailyNews from '../../[caType]/DailyNews'

export default async function DailyNewsCategoryPage({
  params,
}: {
  params: Promise<{ mainCategorySlug: string }>
}) {
  const { mainCategorySlug } = await params

  return (
    <div>
      <DailyNews mainCategorySlug={mainCategorySlug} />
    </div>
  )
}