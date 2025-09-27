# E-Cart

E-Cart is an e-commerce website built with ReactJS for a responsive UI, Firebase for backend services, and Supabase for image storage, offering a fast and secure online shopping experience.

## Technologies
- React.js
- Firebase
- Supabase
- Redux
- React Router Dom
- React Hot Toast
- React Icons
- New React Stars

## Features
Login <br />

![image info](screenshots/login.png) <br />

Register <br />

![image info](screenshots/register.png) <br />

Reset Password: Enter your email to receive a link to reset your password.<br />

![image info](screenshots/forgot-password.png) <br />

Confirm Reset Password: Enter your new password to reset it. <br />

![image info](screenshots/confirm-reset-password.png) <br />

Home <br />

![image info](screenshots/home.png) <br />

Product Detail <br />

![image info](screenshots/product-detail.png) <br />

Add Product Review <br />

![image info](screenshots/add-product-review.png) <br />

View Product Reviews <br />

![image info](screenshots/view-product-reviews.png) <br />

Cart <br />

![image info](screenshots/cart.png) <br />

Profile <br />

![image info](screenshots/profile.png) <br />

View Addresses <br />

![image info](screenshots/view-addresses.png) <br />

Add Address <br />

![image info](screenshots/add-address-1.png) <br />
![image info](screenshots/add-address-2.png) <br />

View Orders <br />

![image info](screenshots/view-orders.png) <br />

Change Username and Full Name <br />

![image info](screenshots/change-fullname-and-username.png) <br />

Change Password <br />

![image info](screenshots/change-password.png) <br />

Admin Dashboard <br />

![image info](screenshots/admin-dashboard.png) <br />

Admin View Products <br />

![image info](screenshots/admin-view-products.png) <br />

Admin Add Product <br />

![image info](screenshots/admin-add-product.png) <br />

Admin View Product Detail <br />

![image info](screenshots/admin-view-product-detail.png) <br />

Admin View Product Reviews <br />

![image info](screenshots/admin-view-product-reviews.png) <br />

Admin Delete Product <br />

![image info](screenshots/admin-delete-product.png) <br />

Admin View Orders <br />

![image info](screenshots/admin-view-orders.png) <br />

Admin View Order Details and Update <br />

![image info](screenshots/admin-view-order-details-and-update.png) <br />

Admin View Users <br />

![image info](screenshots/admin-view-users.png) <br />

## Run Website Locally

Clone the project.

```
git clone https://github.com/ashifthekkupuram/talk.git
```

Go to project directory.

```
cd talk
```

```
npm install
```

Create an .env file to add fields for Firebase (for authentication, database, and other services) and Supabase (for storage, as it’s free). Obtain Firebase keys when creating an app in Firebase, and get Supabase keys from the Supabase Dashboard. Ensure you add a storage policy in Supabase for secure access.

```
# Firebase Configuration (Obtain from Firebase Console)
VITE_FIREBASE_API_KEY = <PLACEHOLDER FOR API KEY>
VITE_FIREBASE_AUTH_DOMAIN = <PLACEHOLDER FOR AUTH DOMAIN>
VITE_FIREBASE_PROJECT_ID = <PLACEHOLDER FOR PROJECT ID>
VITE_FIREBASE_STORAGE_BUCKET = <PLACEHOLDER FOR STORAGE BUCKET>
VITE_FIREBASE_MESSAGING_SENDER_ID = <PLACEHOLDER FOR MESSAGING SENDER ID>
VITE_FIREBASE_APP_ID = <PLACEHOLDER FOR APP ID>
VITE_FIREBASE_MEASUREMENT_ID = <PLACEHOLDER FOR MEASUREMENT ID>

# Supabase Configuration (Obtain from Supabase Dashboard)
VITE_SUPABASE_URL = <PLACEHOLDER FOR SUPABASE URL>
VITE_SUPABASE_ANON_KEY = <PLACEHOLDER FOR SUPABASE ANON KEY>
```

Run the project.

```
npm run dev
```
