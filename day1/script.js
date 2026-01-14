// const { createElement } = require("react");
//  let h1 = document.createElement('h1');
//  h1.textContent = "Hello coder army";
//  h1.style.backgroundColor = "blue";
//  h1.style.color = 'black';
//  h1.style.fontSize = '30px';
//  let h2 = document.createElement('h2');
//  h2.textContent = "Hello coder army";
//  h2.style.backgroundColor = "black";
//  h2.style.color = 'white';
//  h2.style.fontSize = '30px';

let root = document.querySelector("#root");
 let react = {
     createElement:function(tag,style,text){
        let element = document.createElement(tag);
        if(typeof text === 'object'){
            let freq = document.createDocumentFragment();
            for(let i of text){
               freq.append(i);
            }
            element.append(freq);
        }
        else{
        element.textContent = text;
        }
        for(let i in style){
            element.style[i] = style[i];
        }
        return element
     }
 }
 let reactDom = {
     render : function(element,root){
         root.append(element);  
     }
 }
 let h1 = react.createElement("h1",{backgroundColor:"blue",color:"black",fontSize:"30px"},"hello world");
 let h2 = react.createElement("h2",{backgroundColor:"black",color:"white",fontSize:"20px"},"hello inda");
 let li1 = react.createElement('li',{},"HTML");
 let li2 = react.createElement('li',{},"CSS");
 let li3 = react.createElement('li',{},"JS");
 let ul = react.createElement('ul',{},[li1,li2,li3]);
 reactDom.render(h1,root);
 reactDom.render(h2,root);
 reactDom.render(ul,root);
//  root.append(h1);
//  root.append(h2);