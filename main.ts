import s from"fs"
let f=s.readdirSync("/input")[0];s.writeFileSync("/output/"+f.slice(0,-2)+"out",s.readFileSync("/input/"+f).map(c=>c^32*((c|32)-97>>>0<26)))
