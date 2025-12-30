"use client"

import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import { useState } from 'react'
import { FaStar } from 'react-icons/fa'

export interface HomePageReviewCardProps {
  author: string
  score: number
  color: string
  date: Date
  description: string
}

export function HomePageReviewCard({
  author,
  score,
  color,
  date,
  description,
}: HomePageReviewCardProps) {
  dayjs.extend(relativeTime)

  const [seeMore, setSeeMore] = useState<boolean>(false)

  return (
    <div className="flex flex-col rounded-lg shadow-lg h-fit mb-4 justify-between ">
      <div>
        <div
          className="flex items-center justify-center rounded-full w-16 h-16 -mt-5 mx-auto"
          style={{ backgroundColor: color }}
        >
          <span className="text-white text-3xl text-center">
            {author.charAt(0)}
          </span>
        </div>
        <div className="flex flex-col mt-2 text-gray-700 items-center">
          <span className="font-bold">{author}</span>
          <p>{dayjs().locale('de').to(date)}</p>
        </div>
        <div className="flex flex-row justify-center gap-2 mt-4">
          {Array.from(Array(score)).map((_, key) => (
            <FaStar size={'24px'} className="text-yellow-400" key={key} />
          ))}
        </div>
        <div className="px-4 mt-4 transition-all duration-100 ease-linear">
          <span className="whitespace-pre-wrap text-gray-700">
            {seeMore ? description : description.split("\n")[0] + '..'}
          </span>
        </div>
      </div>
      <div className="mt-2 mb-4  text-center">
        <span
          className="underline text-blue-500 hover:cursor-pointer"
          onClick={() => setSeeMore((v) => !v)}
        >
          {seeMore ? 'Weniger' : 'Mehr'}
        </span>
      </div>
    </div>
  )
}
