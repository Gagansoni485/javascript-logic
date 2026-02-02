function isBalanced(str){
     let stack = [];
     let map = {
        '(' : ')',
        '{' : '}',
        '[' : ']'
     }
    
        for(let ch of str){
            if ( ch === '(' || ch === '{' || ch === '['){
                stack.push(ch) ;
            }
        
        else if (ch === ')' || ch === ']' || ch === '}') {
            if (stack.length === 0) return false;

            let top = stack.pop();
            if (top !== map[ch]) return false;
            else return true ;
        }
    }

    return stack.length === 0;
}

isBalanced("()");        // true
isBalanced("([{}])");   // true
  