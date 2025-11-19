const BasePage = require('./BasePage');

class ProductDetailsPage extends BasePage {
  constructor(page) {
    super(page);
    this.productTitle = page.locator('.inventory_details_name');
    this.productDescription = page.locator('.inventory_details_desc');
    this.productPrice = page.locator('.inventory_details_price');
    this.addToCartBtn = page.locator('button[id^="add-to-cart"]');
  }

  async getProductInfo() {
    return {
      title: await this.getText(this.productTitle),
      description: await this.getText(this.productDescription),
      price: await this.getText(this.productPrice)
    };
  }

  async addToCart() {
    await this.addToCartBtn.click();
  }
}

module.exports = ProductDetailsPage;
