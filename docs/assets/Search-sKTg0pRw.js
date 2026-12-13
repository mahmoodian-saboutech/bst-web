import{j as e}from"./app-vyd1tYEI.js";import{C as r}from"./CodeBlock-CrpjV_Hh.js";import{S as l,D as t}from"./Shell-BYWvDsQt.js";import{S as o}from"./SearchLesson-B8fVkNg7.js";import"./bst-C8VLggwz.js";import"./runner-BCyhVHWk.js";import"./ChoicePanel-UvQ_knQO.js";import"./TreeView-D-HV-7ba.js";const s=`def search(node, label):
    if node is None or node.label == label:
        return node
    elif node.label > label:
        return search(node.leftChild, label)
    else:
        return search(node.rightChild, label)`;function f(){return e.jsxs(l,{title:"G را پیدا کن",children:[e.jsx(t,{stageId:"search",children:"G را پیدا کن"}),e.jsx("p",{className:"mt-4 leading-8",children:"از ریشه شروع کن. اگر هدف کوچک‌تر است فقط چپ، اگر بزرگ‌تر است فقط راست، اگر برابر است همان گره است. این درخت با ترتیب E، C، H، A، D، F، I، B، G، J ساخته شده. G زیر H و سمت راست F نشسته است."}),e.jsx(o,{taskId:"letter-g",keys:["E","C","H","A","D","F","I","B","G","J"],target:"G"}),e.jsx(r,{code:s,title:"کد جست‌وجو"})]})}export{f as default};
