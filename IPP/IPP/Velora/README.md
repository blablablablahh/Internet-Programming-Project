# Velora — Clothing Store Website

Velora is a clothing e-commerce website prepared as a school project using HTML, CSS and JavaScript. The purpose of the project is to practise creating connected web pages, designing a responsive layout and using JavaScript for user interactions.

The website contains 30 products with photographs and descriptions. Its slogan is “The strongest detail you wear is you.” White, purple and light lilac were chosen for the design. Turkish and English language options are available through the TR / EN buttons in the header.

## Project Structure

The project consists of four main pages. Each page has a different purpose, and they are connected through the navigation menu and product links.

The product listing page, `index.html`, displays the collection. Users can search by product name or color, filter by category and sort the results. They can also add products to their favorites.

The product detail page, `urun.html`, shows information about the selected product, including its photograph, description, price and size options. A size must be selected before the product can be added to the cart.

The form page, `kayit.html`, collects basic user information. It checks the required fields and displays messages when the information is missing or invalid. The same page is used for delivery details and sample order confirmation during checkout.

The shopping cart page, `sepet.html`, presents the selected products in a table. Users can change quantities, remove products and view the subtotal, shipping fee and final total.

## Technologies and Files

HTML is used for the page structure, forms and links. CSS is used for the visual design and layouts that adapt to different screen sizes. JavaScript handles the product list, filters, favorites, form validation and cart operations.

The shared styles are kept in `style.css`. Product information is stored in `urunler.js`, while `urunler-en.js` contains the English product translations. The `i18n.js` file manages language switching, and `script.js` contains the main website functions. Product photographs are stored in the `resimler` folder.

The project does not require a JavaScript framework or a database.

## Data Transfer and Form Validation

When a product is selected, its ID is passed to the detail page through the URL. For example, `urun.html?id=1` opens the product with that ID. This allows the same detail page to display different products.

The cart and favorites are saved in the browser using `localStorage`. The language preference is also saved so that it remains the same when moving between pages. Changing the language does not clear the cart or the information entered in the form.

The form checks the first name, last name, email address, phone number, city, address and acknowledgment checkbox. Error messages appear beside the relevant fields. Personal information entered in the form is not permanently stored or sent to a server.

## Cart and Checkout

Products can be added to the cart after choosing a size. Different sizes of the same product appear as separate items. The quantity for each product and size combination can be changed from 1 to 10.

The sample shipping fee is TRY 79 for nonempty carts below TRY 2,000. Shipping is free for subtotals of TRY 2,000 or more. The totals are updated when quantities change or products are removed.

The Checkout button opens the delivery form. After valid information is submitted, a sample order number and order summary are displayed, and the cart is cleared. An empty cart cannot be used to complete an order.

## Running the Project

First, extract the project ZIP file and open the folder in VS Code. Install the Live Server extension if necessary. Then right-click `index.html` and select **Open with Live Server**.

The HTML file can also be opened directly in a browser, but using Live Server is recommended for consistent storage behavior between pages. No package installation is required for the website itself.

## Testing and Limitations

Code checks have been carried out for JavaScript syntax, product data, image files, cart calculations, form validation and language switching logic. Before submission, the website should also be tested in a browser by adding products, changing quantities, submitting invalid forms and completing a sample order. The layout should be checked at different screen sizes.

Velora is an educational demonstration rather than a real online store. Prices and size options are examples. The website does not create real accounts, take payments or arrange deliveries. The order confirmation is only shown on the current screen and disappears when the page is refreshed.

## Resources and Support

Product photographs were supplied for the project. ChatGPT/Codex assistance was used during code development, translation and documentation. The project should be reviewed and tested by the team before submission.

## Project Team


1. First name: Rahime   
   Last name: Çelik
   Student number:2024555024    
   Contribution: index.html and style.css

2. First name: Nursima  
   Last name: Özbölük
   Student number: 2024555068  
   Contribution: urun.html and style.css

3. First name: Nadhıfa Juma  
   Last name: Makunge  
   Student number: 2024555302  
   Contribution: kayit.html and style.css

4. First name: Revşan  
   Last name: Osman  
   Student number: 2025555323  
   Contribution: sepet.html and style.css

School: Çukurova University

Course: Internet Programming

Teacher: Mehmet Sarıgül

Submission date: 6.12.2026
