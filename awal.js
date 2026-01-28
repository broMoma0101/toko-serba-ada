document.addEventListener('DOMContentLoaded', () => {
  fetch('http://127.0.0.1:5001')
    .then(response => response.json())
    .then(products => {
      const productList = document.getElementById('product-list');
      products.forEach(product => {
        const item = document.createElement('div');
        item.classList.add('product-item');
        item.innerHTML = `
          <img src="${product.image}" alt="${product.name}">
          <h3>${product.name}</h3>
          <p>Rp ${product.price.toLocaleString()}</p>
        `;
        productList.appendChild(item);
      });
    })
    .catch(error => console.error('Error fetching products:', error));
});