import F from"fs"
let p="/input/",[n]=F.readdirSync(p)
let s=`${F.readFileSync(p+n)}`.replace(/[A-Za-z]/g,c=>String.fromCharCode(c.charCodeAt(0)^32))
F.writeFileSync("/output/"+n.replace(/\.in$/,".out"),s.endsWith("\n")?s:s+"\n")
