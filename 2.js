let arr = [1, 4, 5, 34, 23, 98, 78, 34, 89, 99];
let j = 0;
let i = arr.length -1;

while(i>j){
  
    [arr[j], arr[i]] =  [arr[i], arr[j]]

    j++;
    i--;
}

console.log(arr)