import{j as e}from"./app-WKMVXN_0.js";import{C as r}from"./CodeBlock-BNFXp7Ir.js";import{S as t,H as l}from"./Shell-CZWmvHE5.js";import{S as o}from"./SearchLesson-ZfoCoSLi.js";import"./useBaseUiId-DG6ZGppK.js";import"./separator-DHTsQO-0.js";import"./bst-C8VLggwz.js";import"./runner-BCyhVHWk.js";import"./ChoicePanel-CFbgA0Dt.js";import"./FeedbackNote-C9n72gDe.js";import"./TreeView-BsVWmWNw.js";const s=`def search(node, label):
    if node is None or node.label == label:
        return node
    elif node.label > label:
        return search(node.leftChild, label)
    else:
        return search(node.rightChild, label)`;function j(){return e.jsxs(t,{title:"G را پیدا کن",children:[e.jsx(l,{stageId:"search",children:"G را پیدا کن"}),e.jsx("p",{className:"mt-4 leading-8",children:"از ریشه شروع کن. اگر هدف کوچک‌تر است فقط چپ، اگر بزرگ‌تر است فقط راست، اگر برابر است همان گره است. این درخت با ترتیب E، C، H، A، D، F، I، B، G، J ساخته شده. G زیر H و سمت راست F نشسته است."}),e.jsx(o,{taskId:"letter-g",keys:["E","C","H","A","D","F","I","B","G","J"],target:"G"}),e.jsx(r,{code:s,title:"کد جست‌وجو"})]})}export{j as default};
