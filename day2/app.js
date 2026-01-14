let ele = React.createElement("h1",{id:"h1",className:"header",style:{background:"red",color:"white"}},"hello world");
let ele2 = React.createElement("h1",{id:"h1",className:"header",style:{background:"red",color:"white"}},"hello");
let div = React.createElement("div",{},[ele,ele2])
let root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(div);