import { useEffect, useState } from 'react'
import day03Input from './input.txt'

interface InputProps {
    input: string,
    pattern: RegExp
}

function cleanInput({input, pattern}:InputProps): string[] | null {
    return input.match(pattern)
}
const day0301 = (input: string): number | undefined => {

    const pattern = /mul\(\d{1,3},\d{1,3}\)/g
    const cleaned = cleanInput({input, pattern})

    const sum = cleaned?.reduce((result, element) => {
        const nums = element.match(/\d{1,3}/g)?.map(Number) || [0,0]
        return result+nums[0]*nums[1]
    }, 0)

    return sum
}

const day0302 = (input: string) => {

    const pattern = /do\(\)|don't\(\)|mul\(\d{1,3},\d{1,3}\)/g

    let isdo: boolean = true
    const cleanedMul: string[] = []
    cleanInput({input, pattern})?.map(element => {
        element.match(/mul/g) && isdo && cleanedMul.push(element)
        isdo=element.match(/do\(\)/g)? true:element.match(/don't\(\)/g)?false:isdo
    })

    const sum = cleanedMul?.reduce((result, element) => {
        const nums = element.match(/\d{1,3}/g)?.map(Number) || [0,0]
        return result+nums[0]*nums[1]
    },0)

    return sum
}

export default function Day03() {

    const [input, setInput] = useState('')
    useEffect(() => {
        fetch(day03Input)
        .then((res) => res.text())
        .then((data) => setInput(data))
        .catch((err) => console.error('Failed to retrieve data:', err))
    },[day03Input])

    const day0301result = day0301(input)
    const day0302result = day0302(input)

    return (
    <div className='text-center font-mono'>
        <p className='text-[#009900] text-xl mb-2'>--- Day 3: Mull It Over ---</p>
        <p className='text-lg'>--- Part One ---</p>
        <p className='text-lg'>{day0301result}</p>
        <p className='text-lg'>--- Part Two ---</p>
        <p className='text-lg'>{day0302result}</p>
    </div>
    )
}