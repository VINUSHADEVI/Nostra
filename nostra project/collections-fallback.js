// Fallback products data
const products = [
    {
        id:1,
        name:"Floral Summer Shirt",
        src:"products/f1.jpg",
        desc:"",
        price:29,
        tags:["new","blue","summer"]
    },
    {
        id:2,
        name:"Summer Green",
        src:"products/f2.jpg",
        desc:"",
        price:29,
        tags:["new","green","beach"]
    },
    {
        id:3,
        name:"Party Floral Shirt",
        src:"products/f3.jpg",
        desc:"",
        price:39,
        tags:["old","red","party"]
    },
    {
        id:4,
        name:"Floral Summer Shirt",
        src:"products/f4.jpg",
        desc:"",
        price:39,
        tags:["old","white","beach"]
    },
    {
        id:5,
        name:"Beach Shirt",
        src:"products/f5.jpg",
        desc:"",
        price:59,
        tags:["old","white","beach"]
    },
    {
        id:6,
        name:"Shirt Party Red",
        src:"products/f6.jpg",
        desc:"",
        price:59,
        tags:["old","red","party"]
    }
];

document.addEventListener('DOMContentLoaded', function() {
    console.log('Loading products...');
    
    // Offer bar
    var offerBar = document.querySelector(".offer-bar")
    if(offerBar) {
        var closeBtn = document.getElementById("offer-close");
        if(closeBtn) {
            closeBtn.addEventListener("click", function(){
                offerBar.style.display="none"
            })
        }
    }

    // Side navigation
    var sideNavMenu = document.querySelector(".navbar-menu-toggle")
    var sidenavbar = document.querySelector(".side-navbar")
    if(sideNavMenu && sidenavbar) {
        sideNavMenu.addEventListener("click", function(){
            sidenavbar.style.marginLeft="0px"
        })
    }

    var sideCloseBtn = document.getElementById("side-navbar-close")
    if(sideCloseBtn) {
        sideCloseBtn.addEventListener("click", function(){
            document.querySelector(".side-navbar").style.marginLeft = "-60%"
        })
    }

    // Load products
    var container = document.querySelector(".products")
    if(container) {
        products.forEach(function(product){
            var createItem = document.createElement("div")
            createItem.classList.add("product")
            createItem.innerHTML = '<img src="img/' + product.src + '">' +
                '<h1>' + product.name + '</h1>' +
                '<p>$' + product.price + '</p>' +
                '<tags style="visibility:hidden;">' + product.tags.join(',') + '</tags>'

            container.appendChild(createItem)
        })
        console.log('Products loaded successfully');
    }

    // Filter functionality
    var filterList = []
    var tags = document.querySelectorAll('input[name="tags"]')
    
    tags.forEach(function(tag){
        tag.addEventListener("change", function(e){
            if(e.target.checked) {
                filterList.push(e.target.value)
                update()
            } else {
                filterList = filterList.filter(function(item) { 
                    return item !== e.target.value 
                });
                update()
            }
        })
    })

    function update() {
        var productList = document.querySelectorAll(".product")
        for(var i=0; i<productList.length; i++){
            var check = false
            var product = productList[i]
            var temp = product.querySelector("tags").innerHTML
            var tempFilterArray = temp.split(',');
            
            filterList.forEach(function(j){
                tempFilterArray.forEach(function(k){
                    if(j == k) {
                        check = true
                    }
                })
            })

            if(!check && filterList.length > 0) {
                product.style.display = "none"
            } else {
                product.style.display = "block"
            }
        }
    }
});