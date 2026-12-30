import F from"fs"
let p="/input/",[n]=F.readdirSync(p)
let s=F.readFileSync(p+n,"utf8").replace(/[A-Za-z]/g,c=>String.fromCharCode(c.charCodeAt(0)^32))
if(!s.endsWith("\n"))s+="\n"
F.writeFileSync("/output/"+n.replace(/\.in$/,".out"),s)
