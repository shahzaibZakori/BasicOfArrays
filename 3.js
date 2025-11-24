let arr = [1, 0, 0, 0, 0, 1, 1, 0, 1, 1];
let j = 0;
let i = 0;

while(i<arr.length){
  
    
    if (arr[i] === 0) {
            [arr[j], arr[i]] =  [arr[i], arr[j]]
        j++
    }
    i++;
}

console.log(arr)