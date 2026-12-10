import fs from'fs'
let[n]=fs.readdirSync('/input'),s=fs.readFileSync('/input/'+n)+''
fs.writeFileSync(`/output/${n.slice(0,-2)}out`,s.replace(/^.+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))