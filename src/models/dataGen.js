
const pool = require('./connection');

// --------------------------------------------------
// ORIGINAL SAMPLE DATA
// --------------------------------------------------

const generateData = async () => {
    const [rows] = await pool.query(
        'SELECT COUNT(*) AS count FROM type'
    );

    if (rows[0].count > 0) {
        console.log('Sample data already exists');
        await generateExtraData();
        return;
    }

    await pool.query(`
        INSERT INTO type (name)
        VALUES ('Customer'), ('Admin')
    `);

    await pool.query(`
        INSERT INTO language (name)
        VALUES ('English'), ('Tamil'), ('Malay'), ('Mandarin')
    `);

    await pool.query(`
        INSERT INTO genre (name, description)
        VALUES
        ('Action', 'Action movies'),
        ('Comedy', 'Comedy movies'),
        ('Drama', 'Drama movies'),
        ('Thriller', 'Thriller movies')
    `);

    await pool.query(`
        INSERT INTO hall (hall_num)
        VALUES (1), (2)
    `);

    await pool.query(`
        INSERT INTO tier (name)
        VALUES ('Standard'), ('Premium')
    `);

    await pool.query(`
        INSERT INTO seat_type (name, price)
        VALUES ('Standard', 12), ('Premium', 18)
    `);

    await pool.query(`
        INSERT INTO status (name)
        VALUES
        ('Available'),
        ('Booked'),
        ('Pending'),
        ('Confirmed'),
        ('Cancelled'),
        ('Paid'),
        ('Failed')
    `);

    await pool.query(`
        INSERT INTO food_category (name)
        VALUES ('Popcorn'), ('Drinks'), ('Snacks')
    `);

    await pool.query(`
        INSERT INTO users
        (name, phone_num, email, password, date_of_birth, type_id)
        VALUES
        ('Test User', '91234567', 'test@example.com',
         'password123', '2000-05-10', 1)
    `);

    await pool.query(`
        INSERT INTO users
        (name, phone_num, email, password, date_of_birth, type_id)
        VALUES
        ('Test Admin', '1234567', 'admin@example.com',
         'password123', '2000-05-10', 2)
    `);

    await pool.query(`
        INSERT INTO product (name)
        VALUES ('Test Movie'), ('Popcorn'), ('Coke')
    `);

    await pool.query(`
        INSERT INTO movie
        (product_id, title, description, duration,
         date, language_id, img, time, price, hall_id, tier_id)
        VALUES
        (1, 'Test Movie', 'Test movie description',
         '120 minutes', '2026-10-01', 1,
         'avengers.jpg', '1350', 12, 1, 1)
    `);

    await pool.query(`
        INSERT INTO movie_genre (genre_id, product_id)
        VALUES (1, 1)
    `);

    await pool.query(`
        INSERT INTO seat (row, col_num, seat_type_id)
        VALUES
        ('A',1,1),('A',2,1),('A',3,1),('A',4,1),('A',5,1),
        ('A',6,1),('A',7,1),('A',8,1),('A',9,1),('A',10,1),
        ('B',1,1),('B',2,1),('B',3,1),('B',4,1),('B',5,1),
        ('B',6,1),('B',7,1),('B',8,1),('B',9,1),('B',10,1),
        ('C',1,2),('C',2,2),('C',3,2),('C',4,2),('C',5,2),
        ('C',6,2),('C',7,2),('C',8,2),('C',9,2),('C',10,2),
        ('D',1,2),('D',2,2),('D',3,2),('D',4,2),('D',5,2),
        ('D',6,2),('D',7,2),('D',8,2),('D',9,2),('D',10,2)
    `);

    await pool.query(`
        INSERT INTO screening (seat_id, product_id, status_id)
        VALUES
        (1,1,2),(2,1,1),(3,1,1),(4,1,1),(5,1,1),
        (6,1,1),(7,1,1),(8,1,1),(9,1,1),(10,1,1),
        (11,1,1),(12,1,1),(13,1,1),(14,1,1),(15,1,1),
        (16,1,2),(17,1,1),(18,1,1),(19,1,1),(20,1,1),
        (21,1,1),(22,1,1),(23,1,1),(24,1,1),(25,1,1),
        (26,1,1),(27,1,1),(28,1,1),(29,1,1),(30,1,1),
        (31,1,1),(32,1,1),(33,1,1),(34,1,1),(35,1,1),
        (36,1,1),(37,1,2),(38,1,1),(39,1,1),(40,1,1)
    `);

    await pool.query(`
        INSERT INTO food
        (product_id, name, description, price, category_id, img)
        VALUES
        (2, 'Popcorn', 'Regular popcorn', 6.50, 1, 'popcorn.jpg'),
        (3, 'Coke', 'Regular Coke', 3.50, 2, 'coke.jpg')
    `);

    console.log('Sample data generated');

    await generateExtraData();
};

// --------------------------------------------------
// ADDITIONAL MOVIES AND FOOD
// --------------------------------------------------

const generateExtraData = async () => {

    const movies = [
        {
            title: 'Back to Love',
            description: 'Demo romantic drama movie listing.',
            duration: '115 minutes',
            date: '2026-12-04',
            language: 'English',
            img: 'back_to_love.jpg',
            time: '1400',
            price: 12,
            hall: 1,
            tier: 'Standard',
            genres: ['Drama']
        },
        {
            title: 'Jailer 2',
            description: 'Demo Tamil action thriller movie listing.',
            duration: '150 minutes',
            date: '2026-12-05',
            language: 'Tamil',
            img: 'jailer2.jpg',
            time: '1830',
            price: 18,
            hall: 2,
            tier: 'Premium',
            genres: ['Action', 'Thriller']
        },
        {
            title: 'Street Fighter',
            description: 'Demo action movie listing.',
            duration: '125 minutes',
            date: '2026-12-06',
            language: 'English',
            img: 'street_fighter.jpg',
            time: '1600',
            price: 12,
            hall: 1,
            tier: 'Standard',
            genres: ['Action']
        },
        {
            title: 'The Violinist',
            description: 'Demo musical drama movie listing.',
            duration: '110 minutes',
            date: '2026-12-07',
            language: 'English',
            img: 'the_violinist.jpg',
            time: '1930',
            price: 18,
            hall: 2,
            tier: 'Premium',
            genres: ['Drama']
        }
    ];

    const foods = [
        {
            name: 'Cheese Pizza',
            description: 'Cheesy pizza slice',
            price: 5.50,
            category: 'Snacks',
            img: 'cheese_pizza.jpg'
        },
        {
            name: 'Hawaiian Pizza',
            description: 'Pizza with pineapple and ham',
            price: 6.50,
            category: 'Snacks',
            img: 'hawaiian_pizza.jpg'
        },
        {
            name: 'Pepperoni Pizza',
            description: 'Pepperoni pizza slice',
            price: 6.50,
            category: 'Snacks',
            img: 'pepperoni_pizza.jpg'
        }
    ];

    const conn = await pool.getConnection();

    try {
        await conn.beginTransaction();

        // Find IDs by actual values instead of assuming
        // that auto-increment IDs always start at 1.
        const lookup = async (sql, value) => {
            const [rows] = await conn.query(sql, [value]);

            if (rows.length !== 1) {
                throw new Error(
                    `Expected one record for ${value}, found ${rows.length}`
                );
            }

            return Object.values(rows[0])[0];
        };

        const availableId = await lookup(
            'SELECT status_id FROM status WHERE name = ?',
            'Available'
        );

        const [seats] = await conn.query(
            'SELECT seat_id FROM seat ORDER BY seat_id'
        );

        if (seats.length === 0) {
            throw new Error('No seats found in database');
        }

        // -----------------------------
        // INSERT MOVIES
        // -----------------------------

        for (const movie of movies) {

            const [existing] = await conn.query(
                'SELECT product_id FROM movie WHERE title = ?',
                [movie.title]
            );

            if (existing.length > 1) {
                throw new Error(
                    `Duplicate movie titles found: ${movie.title}`
                );
            }

            if (existing.length === 1) {
                console.log(`SKIP movie: ${movie.title}`);
                continue;
            }

            const languageId = await lookup(
                'SELECT language_id FROM language WHERE name = ?',
                movie.language
            );

            const hallId = await lookup(
                'SELECT hall_id FROM hall WHERE hall_num = ?',
                movie.hall
            );

            const tierId = await lookup(
                'SELECT tier_id FROM tier WHERE name = ?',
                movie.tier
            );

            const [productResult] = await conn.query(
                'INSERT INTO product (name) VALUES (?)',
                [movie.title]
            );

            const productId = productResult.insertId;

            await conn.query(
                `INSERT INTO movie
                (product_id, title, description, duration,
                 date, language_id, img, time, price,
                 hall_id, tier_id)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    productId,
                    movie.title,
                    movie.description,
                    movie.duration,
                    movie.date,
                    languageId,
                    movie.img,
                    movie.time,
                    movie.price,
                    hallId,
                    tierId
                ]
            );

            for (const genre of movie.genres) {

                const genreId = await lookup(
                    'SELECT genre_id FROM genre WHERE name = ?',
                    genre
                );

                await conn.query(
                    `INSERT INTO movie_genre
                     (genre_id, product_id)
                     VALUES (?, ?)`,
                    [genreId, productId]
                );
            }

            // Give every new movie the existing seats.
            for (const seat of seats) {
                await conn.query(
                    `INSERT INTO screening
                     (seat_id, product_id, status_id)
                     VALUES (?, ?, ?)`,
                    [seat.seat_id, productId, availableId]
                );
            }

            console.log(
                `ADD movie: ${movie.title} (${seats.length} seats)`
            );
        }

        // -----------------------------
        // INSERT FOOD
        // -----------------------------

        for (const food of foods) {

            const [existing] = await conn.query(
                'SELECT product_id FROM food WHERE name = ?',
                [food.name]
            );

            if (existing.length > 1) {
                throw new Error(
                    `Duplicate food names found: ${food.name}`
                );
            }

            if (existing.length === 1) {
                console.log(`SKIP food: ${food.name}`);
                continue;
            }

            const categoryId = await lookup(
                'SELECT category_id FROM food_category WHERE name = ?',
                food.category
            );

            const [productResult] = await conn.query(
                'INSERT INTO product (name) VALUES (?)',
                [food.name]
            );

            await conn.query(
                `INSERT INTO food
                (product_id, name, description,
                 price, category_id, img)
                VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    productResult.insertId,
                    food.name,
                    food.description,
                    food.price,
                    categoryId,
                    food.img
                ]
            );

            console.log(`ADD food: ${food.name}`);
        }

        await conn.commit();

        console.log(
            'Extra sample data generated successfully'
        );

    } catch (error) {

        await conn.rollback();

        console.error(
            'Extra data generation failed:',
            error.message
        );

        throw error;

    } finally {
        conn.release();
    }
};

module.exports = generateData;
