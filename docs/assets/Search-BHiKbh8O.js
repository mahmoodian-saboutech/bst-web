import{j as e}from"./app-D3fnX1gH.js";import{C as r}from"./CodeBlock-hSrE__ex.js";import{S as t,H as l}from"./Shell-CBHdznUA.js";import{S as o}from"./SearchLesson-TCgu3vy9.js";import"./useBaseUiId-bthi0bP7.js";import"./separator-Bag8tyGf.js";import"./bst-C8VLggwz.js";import"./runner-BCyhVHWk.js";import"./ChoicePanel-DSf68krR.js";import"./FeedbackNote-C0EYaEx0.js";import"./TreeView-CrRpck-l.js";const s=`def search(node, label):
    if node is None or node.label == label:
        return node
    elif node.label > label:
        return search(node.leftChild, label)
    else:
        return search(node.rightChild, label)`;function j(){return e.jsxs(t,{title:"G را پیدا کن",children:[e.jsx(l,{stageId:"search",children:"G را پیدا کن"}),e.jsx("p",{className:"mt-4 leading-8",children:"از ریشه شروع کن. اگر هدف کوچک‌تر است فقط چپ، اگر بزرگ‌تر است فقط راست، اگر برابر است همان گره است. این درخت با ترتیب E، C، H، A، D، F، I، B، G، J ساخته شده. G زیر H و سمت راست F نشسته است."}),e.jsx(o,{taskId:"letter-g",keys:["E","C","H","A","D","F","I","B","G","J"],target:"G"}),e.jsx(r,{code:s,title:"کد جست‌وجو"})]})}export{j as default};
