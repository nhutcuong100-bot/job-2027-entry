import{writeFileSync as w,mkdirSync as k}from"node:fs";
const o=process.env["MAKEFUN_OUTPUT_DIR"]||"/output";k(o,{recursive:true});
w(o+"/entry.txt","By 2027, the interpreter will spend the summit apologizing in six languages for the one sentence the AI earpiece mistranslated.");
