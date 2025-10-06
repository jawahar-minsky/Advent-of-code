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
const matches = (inputArray: string[], flag: boolean,horizontalLength: number): number[][] => {
    let pattern = /(?=(MAS|SAM))/g
    let diagonalIndex: number[][]=[]
    
    inputArray.map((element, index) => {
        let matches = element.matchAll(pattern)
        for (const match of matches) {
            let temp = Number(match.index)+1
            let index1 = index<=horizontalLength ? temp:(index-horizontalLength)+temp
            let index2 = index<=horizontalLength ? (flag ? index-temp:horizontalLength-(index-temp)):(flag?horizontalLength-temp:temp)
            index1 && index2 && 
                diagonalIndex.push([index1, index2])
        }
    })

    return diagonalIndex
}

const arraysEqual=(arr1:number[], arr2: number[]): boolean => {
    let result = arr1[0]===arr2[0] ? arr1[1]===arr2[1] ? true: false:false
    return result
}

export const day0402 = (input: string) => {
    const inputArray = input.split('\n')
    const array1 = matches(convertDiagonal(inputArray),true,inputArray[0].length-1)
    const array2 = matches(convertDiagonalReverse(inputArray),false,inputArray[0].length-1)
    const common = array1.filter(element1 => array2.some(element2 => arraysEqual(element1, element2)))
    return common.length
}