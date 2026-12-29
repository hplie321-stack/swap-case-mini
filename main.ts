f=require("fs");
n=f.readdirSync("/input")[0];
b=f.readFileSync("/input/"+n);
for(i in b)
if(((b[i]|32)-97>>>0)<26)
b[i]^=32;
f.writeFileSync("/output/"+n.slice(0,-2)+"out",b)
