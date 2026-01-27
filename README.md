# Development Repository for Gift Bags by Rachael Website

## About the Website

Gift Bags by Rachael is a website showcasing the work of Rachael Honowitz, a trusted industry leader specializing in events, marketing, consulting, high profile brand and product placement, sponsorship opportunities, entertainment marketing, strategic partnerships, media exposure and more. The website highlights clients, events, press coverage, and a gallery of memorable moments from prestigious events and celebrity gifting experiences.

## Main Routes

The website uses React Router with the following main routes:

- **/** - Home page featuring hero section, clients slider, and featured events
- **/brands** - Brands page showcasing brand partnerships
- **/events** - Events page displaying past and upcoming events
- **/gallery** - Gallery page with featured moments carousel and event gallery grid
- **/press** - Press page displaying press coverage and articles
- **/press/view** - Individual press article view page
- **/about** - About page with information about Rachael and the business
- **/contact** - Contact page with contact information

## Directory Structure

### Source Code (`/src`)
- **`/src/routes/`** - Contains all route components (Home.js, Brands.js, Events.js, Gallery.js, Press.js, About.js, Contact.js, ViewPress.js)
- **`/src/components/`** - Reusable React components
  - **`/src/components/gallery/`** - Gallery-specific components
    - **`/src/components/gallery/images/`** - Gallery images (file names become captions)
    - **`/src/components/gallery/other/`** - Featured carousel images
- **`/src/styles/`** - CSS stylesheets for each route and component

### Public Assets (`/public`)
- **`/public/pressImgs/`** - Press article images and logos
- **`/public/pressData.csv`** - CSV file containing all press data (id, title, date, source, type, img, link columns)
- **`/public/home/`** - Home page images
- **`/public/contact/`** - Contact page images
- **`/public/logo.png`** - Website logo
- **`/public/index.html`** - Main HTML file

## How to Add New Press to the Website

### 1. Update the Press Spreadsheet
Open this spreadsheet: https://docs.google.com/spreadsheets/d/10xCzxUqE_TT-U48fnPdn99n7NJs2CXXgtBRuUiLVy8M/edit?usp=sharing

Insert a new row at the top of the sheet:
- Right-click on the row numbers on the left
- Select "Insert 1 row above"

This ensures the newest press item appears first on the website.
Make sure there are no empty rows in the spreadsheet.

### 2. Fill in the Press Details
- Increment the id value by 1 from the previous highest ID.
- Fill in the following columns:
  - **title**
  - **date** (if available, leave blank otherwise)
  - **source** (if available, leave blank otherwise)
  - **type**

Set the type column as follows:
- **long** → full press article with an external link
- **short** → image(s) only, no external link
- **mixed** → both a press article and image(s)

For long entries:
- Upload a logo image from the press source
- Prefer a wide image to match existing logos

### 3. Prepare Images
Upload your image(s) later to the pressImgs folder (see Step 6).

In the spreadsheet's img column:
- Use the exact file name(s)
- Add `/pressImgs/` before each image as a prefix
- Ex. `/pressImgs/image3.jpg`

For multiple images, separate them with a space, pipe, and space: ` | `
- Ex. `/pressImgs/image1.webp | /pressImgs/image2.jpg | /pressImgs/image3.jpg`

### 4. Export the Spreadsheet
Click **File → Download → Comma Separated Values (.csv)**

Rename the downloaded file to `pressData.csv`

### 5. Replace the CSV File on GitHub
Go to the existing file:
https://github.com/imemilyhuang/gift-bags-by-rachael/blob/main/public/pressData.csv

Click the three dots and select **Delete file**.

Navigate to the parent public folder:
https://github.com/imemilyhuang/gift-bags-by-rachael/tree/main/public

Upload the new `pressData.csv` file there.

### 6. Upload Press Images
Upload all press images to the pressImgs folder:
https://github.com/imemilyhuang/gift-bags-by-rachael/tree/main/public/pressImgs

The image file name should not include `/pressImgs/`—that prefix is only used in the spreadsheet. This file name should exactly match the one you entered in the spreadsheet.

Once this is done, you have completed updating the press section!

## How to Update the Gallery

### Add a Gallery Image
Go to:
https://github.com/imemilyhuang/gift-bags-by-rachael/tree/main/src/components/gallery/images

Upload the image.
The file name becomes the caption, so name it exactly as you want it displayed.

**Example caption:**
Abby Berner at The On Location Gift Lounge in Arizona, Super Bowl Weekend, Feb 2023

**File name:**
Abby_Berner_at_The_On_Location_Gift_Lounge_in_Arizona,_Super_Bowl_Weekend,_Feb_2023.jpeg

**Important Notes:**
- File names cannot include `/` or `.` (other than the file extension).
- File names must be shorter than ~170 characters.

### Feature an Image in the Top Carousel (Optional)
If you'd like the image to appear in the carousel at the top of the gallery, upload it to:
https://github.com/imemilyhuang/gift-bags-by-rachael/tree/main/src/components/gallery/other
