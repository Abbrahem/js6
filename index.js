document.addEventListener('DOMContentLoaded', function() {
    const productName = document.getElementById('productName');
    const productPrice = document.getElementById('productPrice');
    const addProduct = document.getElementById('addProduct');
    const productsList = document.getElementById('productsList');
    const calculateTotalBtn = document.getElementById('calculateTotal');
    const totalResult = document.getElementById('totalResult');
    const productDetails = document.getElementById('productDetails');
    
    let products = [];
    
    function calculateTotalPrice(...prices) {
        const subtotal = prices.reduce((sum, price) => sum + price, 0);
        const tax = subtotal * 0.14;
        return subtotal + tax;
    }
    
    function displayProductMessage(productName, finalPrice) {
        return `المنتج: ${productName}, السعر النهائي: ${finalPrice.toFixed(2)} جنيه`;
    }
    
    function addProductToList() {
        const name = productName.value.trim();
        const price = parseFloat(productPrice.value);
        
        if (name === '') {
            alert('يرجى إدخال اسم المنتج');
            return;
        }
        
        if (isNaN(price) || price <= 0) {
            alert('يرجى إدخال سعر صحيح');
            return;
        }
        
        products.push({ name, price });
        renderProductsList();
        
        productName.value = '';
        productPrice.value = '';
        productName.focus();
    }
    
    function renderProductsList() {
        productsList.innerHTML = '';
        
        if (products.length === 0) {
            productsList.innerHTML = '<div class="empty-state">لا توجد منتجات مضافة</div>';
            return;
        }
        
        products.forEach(product => {
            const productItem = document.createElement('div');
            productItem.className = 'product-item';
            productItem.innerHTML = `
                <span class="product-name">${product.name}</span>
                <span class="product-price">${product.price} جنيه</span>
            `;
            productsList.appendChild(productItem);
        });
    }
    
    function calculateAndDisplayTotal() {
        if (products.length === 0) {
            alert('يرجى إضافة منتجات أولاً');
            return;
        }
        
        const prices = products.map(product => product.price);
        const total = calculateTotalPrice(...prices);
        const subtotal = prices.reduce((sum, price) => sum + price, 0);
        const tax = total - subtotal;
        
        totalResult.innerHTML = `
            <div>المجموع قبل الضريبة: ${subtotal.toFixed(2)} جنيه</div>
            <div>الضريبة (14%): ${tax.toFixed(2)} جنيه</div>
            <div style="font-size: 1.6rem; margin-top: 0.5rem;">المجموع النهائي: ${total.toFixed(2)} جنيه</div>
        `;
        totalResult.classList.add('show');
        
        displayProductDetails();
    }
    
    function displayProductDetails() {
        productDetails.innerHTML = '';
        
        products.forEach(product => {
            const priceWithTax = calculateTotalPrice(product.price);
            const message = displayProductMessage(product.name, priceWithTax);
            
            const detailDiv = document.createElement('div');
            detailDiv.className = 'product-detail';
            detailDiv.innerHTML = `
                <div class="product-detail-name">${product.name}</div>
                <div class="product-detail-price">${message}</div>
            `;
            productDetails.appendChild(detailDiv);
        });
    }
    
    addProduct.addEventListener('click', addProductToList);
    calculateTotalBtn.addEventListener('click', calculateAndDisplayTotal);
    
    productName.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            productPrice.focus();
        }
    });
    
    productPrice.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addProductToList();
        }
    });
    
    renderProductsList();
});