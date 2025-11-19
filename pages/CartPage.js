const BasePage = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.cartIcon = page.locator('.shopping_cart_link');
    this.checkoutBtn = page.locator('#checkout');
  }

  async goToCart() {
    await this.cartIcon.click();
  }

  async checkout() {
    await this.checkoutBtn.click();
  }
}

module.exports = CartPage;
