import{Z as o}from"./index-BXjFolql.js";var u=require("fs"),c=require("iconv-lite");function a(e,r){e.indexOf(`
`)===-1&&(e+=`
`);for(var n=/(?:\/\*(.+)\*\/\n)?(.+)\s*\=\s*\"(.+)\"\;\n/gim,i={},t=null;(t=n.exec(e))!==null;)t.index===n.lastIndex&&n.lastIndex++,t[2].substring(0,1)=='"'&&(t[2]=t[2].trim().slice(1,-1)),r?i[t[2]]={value:l(t[3]),comment:t[1]||""}:i[t[2]]=l(t[3]);return i}function s(e){var r="";for(var n in e)o(e[n])=="object"?(e[n].comment&&e[n].comment.length>0&&(r+=`
/*`+e[n].comment+`*/
`),r+='"'+n+'" = "'+f(e[n].value)+`";
`):typeof e[n]=="string"&&(r+=`
"`+n+'" = "'+f(e[n])+`";
`);return r}function f(e){return e.replace(/\"/gim,'\\"')}function l(e){return e.replace(/\\\"/gim,'"')}function d(e,r,n){u.readFile(e,function(i,t){i?r(i,null):r(null,a(c.decode(t,"utf-16"),n))})}function g(e,r){var n=c.decode(u.readFileSync(e),"utf-16");return a(n,r)}function v(e,r,n){u.writeFile(e,c.encode(s(r),"utf-16"),"binary",n)}function p(e,r){return u.writeFileSync(e,c.encode(s(r),"utf-16"))}export{s as compile,a as parse,d as readStrings,g as readStringsSync,v as writeStrings,p as writeStringsSync};
