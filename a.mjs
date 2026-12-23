import {readdirSync,readFileSync,writeFileSync,mkdirSync} from "node:fs";
// code: [trunk0?, length bitmask]
const T={1:[0,1024],20:[1,1792],27:[1,512],30:[0,1024],31:[1,512],32:[1,768],33:[1,512],34:[0,512],39:[0,4032],40:[1,512],41:[1,512],44:[1,1536],45:[0,256],46:[1,896],47:[0,256],48:[0,512],49:[1,4032],51:[1,768],52:[0,1024],55:[1,3072],56:[0,512],60:[1,1792],61:[1,512],64:[1,1792],65:[0,256],66:[1,768],81:[1,1536],82:[1,1792],84:[1,1536],86:[1,3072],90:[1,1024],91:[1,1024],92:[1,1536],94:[1,512],212:[1,512],234:[1,1280],254:[1,512],351:[0,512],353:[1,896],380:[1,512],420:[0,512],852:[0,256],886:[1,768],966:[1,512],971:[1,768],972:[1,768]};
function solve(line){
  let end=line.length;
  for(let i=0;i<line.length;i++){
    const c=line.charCodeAt(i);
    if(c===35||(c>=65&&c<=90)||(c>=97&&c<=122)){
      const tail=line.slice(i).toLowerCase();
      let m=0;
      if(tail.startsWith("extension"))m=9;
      else if(tail.startsWith("ext."))m=4;
      else if(tail.startsWith("ext"))m=3;
      else if(tail[0]==="x"||tail[0]==="#")m=1;
      else return "INVALID";
      let j=i+m;
      while(j<line.length&&(line[j]===" "||line[j]==="\t"))j++;
      let d=0;
      while(j<line.length&&line[j]>="0"&&line[j]<="9"){j++;d++;}
      if(d<1||d>6)return "INVALID";
      while(j<line.length&&(line[j]===" "||line[j]==="\t"))j++;
      if(j!==line.length)return "INVALID";
      end=i;break;
    }
  }
  let digits="",plus=false,seenDigit=false;
  for(let i=0;i<end;i++){
    const ch=line[i],c=line.charCodeAt(i);
    if(c>=48&&c<=57){digits+=ch;seenDigit=true;}
    else if(ch==="+"){if(plus||seenDigit)return "INVALID";plus=true;}
    else if(ch===" "||ch==="\t"||ch==="-"||ch==="."||ch==="/"||ch==="("||ch===")"){}
    else return "INVALID";
  }
  if(!seenDigit)return "INVALID";
  let rest;
  if(plus)rest=digits;
  else if(digits.startsWith("00"))rest=digits.slice(2);
  else if(digits.startsWith("011"))rest=digits.slice(3);
  else if(digits[0]==="0")return "INVALID";
  else if(digits.length===10&&digits[0]>="2")return "+1"+digits;
  else rest=digits;
  let code=null,info=null;
  for(const n of [3,2,1]){
    const cand=rest.slice(0,n);
    if(T[cand]){code=cand;info=T[cand];break;}
  }
  if(!code)return "INVALID";
  let nat=rest.slice(code.length);
  if(info[0]&&nat[0]==="0")nat=nat.slice(1);
  if(!(info[1]>>nat.length&1))return "INVALID";
  if(nat[0]==="0"&&code!=="39")return "INVALID";
  if(code==="1"&&nat[0]<"2")return "INVALID";
  return "+"+code+nat;
}
const name=readdirSync("/input")[0];
let text=readFileSync("/input/"+name,"utf8");
let lines=text.split("\n");
if(lines.length&&lines[lines.length-1]==="")lines.pop();
const out=new Array(lines.length);
for(let i=0;i<lines.length;i++){
  let s=lines[i];
  if(s.endsWith("\r"))s=s.slice(0,-1);
  out[i]=solve(s);
}
mkdirSync("/output",{recursive:true});
writeFileSync("/output/"+name.replace(/\.in$/,".out"),out.join("\n")+"\n");
