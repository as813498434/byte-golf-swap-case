import F from"fs"
let[n]=F.readdirSync("/input")
F.writeFileSync("/output/"+n.slice(0,-2)+"out",F.readFileSync("/input/"+n).map(b=>((b|32)-97>>>0<26)?b^32:b))



