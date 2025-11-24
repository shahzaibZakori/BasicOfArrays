
let arr = [1, 4, 5, 34, 23, 98, 78, 34, 89, 99];
let max = Math.max(arr[0], arr[1]);
let Smax = Math.min(arr[0], arr[1]);

for(let i = 1 ; i<arr.length; i++){
    if (max<arr[i]){
        Smax = max
        max = arr[i]
    }else if (Smax<arr[i] && max !== arr[i]){
        Smax = arr[i]
    }
}

console.log(Smax)