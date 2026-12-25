
# Monsoon Roasters (MERN)

Monsoon Roasters is a welcoming neighbourhood café made for relaxed mornings and good conversations, where you can customise your favourite coffee and reserve a table for your next visit.

![monsoon-roasters home page](screenshots/screenshot.png)

MongoDB + Express + React + Node.

    backend/    REST API (Express), database models (Mongoose)
    frontend/   React app (Vite)

## You need
1. Node.js 20.19 or newer: https://nodejs.org
2. MongoDB, one of:
   - on your computer: MongoDB Community Server, https://www.mongodb.com/try/download/community
   - online: a MongoDB Atlas cluster, https://www.mongodb.com/atlas
     (copy `backend/.env.example` to `backend/.env` and put your connection string in MONGODB_URI)

## Run
Open a terminal in this folder:

    npm run install-all
    npm run dev

Open http://localhost:3000

Do not open the HTML with Live Server. React files must be run by the command above.

The menu is added to the database automatically on first start.

## Run as one server (production)

    npm run build
    npm start

Open http://localhost:5000

## API
| Method | Path | Purpose |
|---|---|---|
| GET | /api/menu | list the menu |
| POST | /api/orders | place an order |
| GET | /api/orders/:id | order status |
| POST | /api/bookings | book a table |

Order status is simulated. There is no payment, login or admin screen.

## License
 
This project is licensed under the Apache License 2.0. You are free to use, modify, and distribute this project according to the license terms.
 
See the [LICENSE](LICENSE) and [NOTICE](NOTICE) files for details.
 
## Author
 
**Atif Khan**
Specialization in Artificial Intelligence and Machine Learning
 
## Find Me Online
For questions, suggestions, or feedback, feel free to connect with me.
 
* **Portfolio:** [Webspace](https://theatif.pages.dev/)
* **GitHub:** [Atif Khan](https://github.com/theatiff/)
## Disclaimer
 
This website is created for entertainment and educational purposes. All trademarks, and third-party assets belong to their respective owners.
 
&copy; 2026 Atif Khan.
 
