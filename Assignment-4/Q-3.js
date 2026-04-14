let N = parseInt(prompt("Enter N:"));
let K = parseInt(prompt("Enter K:"));

let ans = -1;

for (let X = 0; X <= 10000; X++) {
    let val = N + X;
    
    if (val % K == 0) {
        let strVal = val.toString();
        let reversedStr = "";
        
        for (let i = strVal.length - 1; i >= 0; i--) {
            reversedStr = reversedStr + strVal[i];
        }
        
        if (strVal == reversedStr) {
            ans = X;
            break;
        }
    }
}

alert(ans);