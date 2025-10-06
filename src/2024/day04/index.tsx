import { useEffect, useState } from 'react'
import day04Input from './input.txt'
import { day0401 } from './part1'
import { day0402 } from './part2'

export default function Day04() {
    const [input, setInput] = useState('')
    useEffect(() => {
        fetch(day04Input)
        .then((res) => res.text())
        .then((data) => setInput(data))
        .catch((err) => console.error('Failed to fetch data: ', err))

    },[day04Input])
    const day0401result = input ? day0401(input) : 'Fetching'
    const day0402result = input ? day0402(input) : 'Fetching'
    return (
    <div className='text-center font-mono'>
        <p className='text-[#009900] text-xl mb-2'>--- Day 4: Ceres Search ---</p>
        <p className='text-lg'>--- Part One ---</p>
        <p className='text-lg'>{day0401result}</p>
        <p className='text-lg'>--- Part Two ---</p>
        <p className='text-lg'>{day0402result}</p>
    </div>
    )
}