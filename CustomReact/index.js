
function CustomRender (reactEl,Root){
    const domElement = document.createElement(reactEl.type)
    domElement.innerHTML = reactEl.children
    domElement.setAttribute("href", reactEl.prop.href)
    domElement.setAttribute("target", reactEl.prop.target)
    Root.appendChaild(domElement)
}

const reactEl = {
    type: "a",
    prop: {
        href: "https://google.com",
        target: "_blank"
    },
    children: "Click here to visit Google", 
}


const RootEl = document.querySelector("#root")

CustomRender(reactEl,RootEl)