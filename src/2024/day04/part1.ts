// Transposes given array
const convertVertical = (input: string[]): string[] => {
    let result: string[] = []
    input[0]?.split('').map((_, index2) => {
        let temp: string = ''
        input.map((_,index1) => {
            temp+=input[index1][index2]
        })
        result.push(temp)
    })
    return result
}

// Diagonal strings of the array are taken in separate array
const convertDiagonal = (input: string[]): string[] => {

    let result: string[] = []
    let index1: number = 0
    let index2: number = 0
    
    for (let i = 0; i<(input[0]?.length+input?.length-1); i++) {
        i > input[0].length-1 ? index2=input[0].length-1:index2=i
        i > input[0].length-1 ? index1=i-(input[0].length-1):index1 = 0
        let temp: string = ''
        while (index2>=0 && index1>=0 && index1 <input.length && index2 < input[0].length) {
            temp += input[index1][index2]
            index1 += 1
            index2 -= 1
        }
        result.push(temp)
    }
    return result
}

const convertDiagonalReverse = (input: string[]): string[] => {

    let result: string[] = []
    let index1: number = 0
    let index2: number = 0
    
    for (let i = 0; i<(input[0]?.length+input?.length-1); i++) {
      i > input[0].length-1 ? index2=0:index2=input[0].length-1-i
      i > input[0].length-1 ? index1=i-(input[0].length-1):index1 = 0
      let temp: string = ''
      while (index2>=0 && index1>=0 && index1 <input.length && index2 < input[0].length) {
        temp += input[index1][index2]
        index1 += 1
        index2 += 1
      }
      result.push(temp)
    }
    return result
}

// Calculates the number of horizontal matches in an array
const matches = (inputArray: string[]): number => {
    //inputArray.map(element => console.log(Array.from(element.matchAll(/(?=(XMAS|SAMX))/g)).map(match => match[1])))
    return inputArray.reduce((count, element) => count+=Array.from(element.matchAll(/(?=(XMAS|SAMX))/g))?.length||0, 0)
}

export const day0401 = (input: string) => {
    const inputArray = input.split('\n')
    let count: number = matches(inputArray)+matches(convertVertical(inputArray))+matches(convertDiagonal(inputArray))+matches(convertDiagonalReverse(inputArray))
    return count
}