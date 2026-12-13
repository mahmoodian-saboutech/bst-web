import{j as e}from"./app-DLzd4nIS.js";import{C as r}from"./CodeBlock-BzeupDm5.js";import{S as l,P as t}from"./Shell-BFadrN7_.js";import{S as o}from"./SearchLesson-DGC_VK0t.js";import"./bst-C8VLggwz.js";import"./runner-BCyhVHWk.js";import"./ChoicePanel-CeZjIrim.js";import"./TreeView-cu9SCXA2.js";const s=`def search(node, label):
    if node is None or node.label == label:
        return node
    elif node.label > label:
        return search(node.leftChild, label)
    else:
        return search(node.rightChild, label)`;function f(){return e.jsxs(l,{title:"G را پیدا کن",children:[e.jsx(t,{stageId:"search",children:"G را پیدا کن"}),e.jsx("p",{className:"mt-4 leading-8",children:"از ریشه شروع کن. اگر هدف کوچک‌تر است فقط چپ، اگر بزرگ‌تر است فقط راست، اگر برابر است همان گره است. این درخت با ترتیب E، C، H، A، D، F، I، B، G، J ساخته شده. G زیر H و سمت راست F نشسته است."}),e.jsx(o,{taskId:"letter-g",keys:["E","C","H","A","D","F","I","B","G","J"],target:"G"}),e.jsx(r,{code:s,title:"کد جست‌وجو"})]})}export{f as default};
