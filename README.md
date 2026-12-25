# Paw Mart

Paw Mart is a web-based pet store for browsing toys and accessories for cats and dogs.

The site loads its products from a Supabase database and shows the name, picture, price in Thai baht, and stock count of each one. Users can view all products, filter them by category, or search by name.

It is built with HTML, CSS, and JavaScript, and works on both desktop and phone screens.

**Live site:** [https://tintunaung124.github.io/Paw-Mart/](https://tintunaung124.github.io/Paw-Mart/)

## Demo
![Demo](demo.gif)

## How to Install & Run Locally

You need [Python](https://www.python.org/downloads/) to run the local web server.

### 1. Clone the Repository

Open your terminal and clone the project, then navigate into the project folder:

```bash
git clone https://github.com/tintunaung124/Paw-Mart.git
cd Paw-Mart
```

### 2. Run the Application

```bash
python -m http.server 8000
```

### 3. Open the Application

Navigate to the following URL in your web browser:
[http://localhost:8000](http://localhost:8000)

## Use Your Own Database (Optional)

The project is already connected to a Supabase database. To use your own:

1. Create a project at [Supabase](https://supabase.com/).
2. Open the **SQL Editor**, paste in the contents of `pawmart.sql`, and run it. This creates the tables and adds the products.
3. Open `supabase.js` and replace the URL and key with the ones from your project's API settings:

```javascript
const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseKey = 'YOUR_SUPABASE_PUBLISHABLE_KEY';
```

Only use the publishable key. Never put a secret or service-role key in this file, because anyone visiting the site can read it.

## Current Limitations

The **Add to cart** button does not work yet. The site does not have a cart or checkout.
