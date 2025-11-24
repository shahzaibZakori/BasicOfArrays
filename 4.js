let arr = [-1, 20, 10, -10, -20, 11, -11, -10, 18, 19];
let j = 0;
let i = 0;

while(i<arr.length){
  
    
    if (arr[i] < 0) {
            [arr[j], arr[i]] =  [arr[i], arr[j]]
        j++
    }
    i++;
}

console.log(arr)