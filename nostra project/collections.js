import {products} from "./products.js";

document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, products:', products);
    
    var offerBar = document.querySelector(".offer-bar")
    if(offerBar) {
        document.getElementById("offer-close").addEventListener("click", function(){
            offerBar.style.display="none"
        })
    }

    var sideNavMenu=document.querySelector(".navbar-menu-toggle")
    var sidenavbar = document.querySelector(".side-navbar")
    if(sideNavMenu && sidenavbar) {
        sideNavMenu.addEventListener("click",function(){
            sidenavbar.style.marginLeft="0px"
        })
    }

    var closeBtn = document.getElementById("side-navbar-close")
    if(closeBtn) {
        closeBtn.addEventListener("click",()=>{
            document.querySelector(".side-navbar").style.marginLeft = "-60%"
        })
    }

    var container=document.querySelector(".products")
    if(container && products) {
        console.log('Loading products...');
        products.forEach((product)=>{
            var createItem = document.createElement("div")
            createItem.classList.add("product")
            createItem.innerHTML=` <img src="img/${product.src}">
            <h1>${product.name}</h1>
            <p>$${product.price}</p>
            <tags style="visibility:hidden;">${product.tags.join(',')}</tags>`

            container.append(createItem)
        })
        console.log('Products loaded successfully');
    } else {
        console.error('Container or products not found:', {container, products});
    }
});

    var filterList =[]
    var tags = document.querySelectorAll('input[name="tags"]')
    console.log('Filter tags found:', tags.length);

    tags.forEach((tag)=>{
        tag.addEventListener("change",(e)=>{
            if(e.target.checked) {
                filterList.push(e.target.value)
                console.log(filterList)
                update()
            } else {
                filterList = filterList.filter(item => item !== e.target.value);
                update()
            }
        })
    })

    function update() {
        var productList = document.querySelectorAll(".product")
        for(var i=0;i<productList.length;i++){
            var check = false
            var product=productList[i]
            var temp=product.querySelector("tags").innerHTML
            const tempFilterArray = temp.split(',');
            
            filterList.forEach((j)=>{
                tempFilterArray.forEach((i)=>{
                    if(j==i) {
                        check=true
                    }
                })
            })

            if(!check && filterList.length>0) {
                product.style.display="none"
            } else {
                product.style.display="block"
            }
        }
    }
});