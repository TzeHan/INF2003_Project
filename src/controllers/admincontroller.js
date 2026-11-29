const foodQuery = require('../models/foodModel');
const movieQuery = require('../models/movieModel');
const path = require('path');
const fs = require('fs'); 

exports.addFood = async(req,res)=>{
            try{
                const {name,description,category_id,price} = req.body;

                let imageName = null;
                if (req.file) {
                    imageName = req.file.filename + path.extname(req.file.originalname);
                    
                    // Rename the file so it has the extension
                    const fs = require('fs');
                    const oldPath = req.file.path;
                    const newPath = req.file.path + path.extname(req.file.originalname);
                    fs.renameSync(oldPath, newPath);
                }

                const food = {
                    name: name,
                    description: description,
                    price: price,
                    category_id: category_id,
                    image:imageName
                }
                console.log(food);
                const result = await foodQuery.createFood(food);
                 if (result.affectedRows === 0) {
                    return res.status(400).send("Failed to add food.");
                }
                res.redirect('/food/1')
            }
            catch(err){
                console.error(err);
                res.status(500).render('error',{error:'Error'})
            }
};

exports.getFoodPage = async(req, res)=> {
        try{
            if (!req.session.user || req.session.user.type_id != 2) {
                    return res.send('access denied.'); 
            }   
            const categories = await foodQuery.findAllCategory()
            res.render('admin_create_food',{ categories: categories })
        }
        catch(err){
            console.error(err);
            res.status(500).render('error',{error:'Error'})
        }
};

exports.getFoodDetail = async(req,res) =>{
    try{
        if (!req.session.user || req.session.user.type_id != 2) {
            return res.send('access denied.'); 
        }
    const food = await foodQuery.findFoodById(req.params.id);
    const categories = await foodQuery.findAllCategory();
    res.render('admin_edit_food', { food: food ,categories: categories});
    }
    catch(err){
            console.error(err);
            res.status(500).render('error',{error:'Error'})
        }
};

exports.updateFood = async (req, res) => {
    try {
        const {product_id,name, description, category_id, price } = req.body;

        const existingFood = await foodQuery.findFoodById(product_id);

        let imageName = existingFood.img;

        if (req.file) {
            imageName = req.file.filename + path.extname(req.file.originalname);
            
            const oldPath = req.file.path;
            const newPath = req.file.path + path.extname(req.file.originalname);
            fs.renameSync(oldPath, newPath);
        }

        const updatedFood = {
            product_id,
            name,
            description,
            price,
            category_id,
            image: imageName
        };

        console.log(updatedFood);

        await foodQuery.updateFood(updatedFood);
        
        res.redirect('/food/1');
        
    } catch (err) {
        console.error(err);
        res.status(500).render('error', { error: 'Error' });
    }
};


exports.getMovieDetail = async(req,res) =>{
    try{
        if (!req.session.user || req.session.user.type_id != 2) {
            return res.send('access denied.'); 
        }
        const movie = await movieQuery.findById(req.params.id);
        const languages = await movieQuery.findAllLanguages();
        const halls = await movieQuery.findAllHall();
        const tiers = await movieQuery.findAllTier();
        res.render('admin_edit_movie', { movie:movie, languages:languages, halls:halls, tiers:tiers });
    }
    catch(err){
        console.error(err);
        res.status(500).render('error',{error:'Error'})
    }
};

exports.updateMovie = async (req, res) => {
    try {
        const {id, title, language_id, hall_id, tier_id, duration, date, time, price, description} = req.body;

        const existingMovie = await movieQuery.findById(id);
        let imageName = existingMovie.img;

        if (req.file) {
            imageName = req.file.filename + path.extname(req.file.originalname);
            const oldPath = req.file.path;
            const newPath = req.file.path + path.extname(req.file.originalname);
            fs.renameSync(oldPath, newPath);
        }

        const updatedMovie = {
            product_id: id,
            title,
            language_id,
            hall_id,
            tier_id,
            duration,
            date,
            time,
            price,
            description,
            img: imageName
        };

        await movieQuery.update(updatedMovie);
        res.redirect('/');
    } catch (err) {
        console.error(err);
        res.status(500).render('error', { error: 'Error' });
    }
};

exports.getCreateMoviePage = async (req, res) => {
    try {
        if (!req.session.user || req.session.user.type_id != 2) {
            return res.send('access denied.'); 
        }
        const tiers = await movieQuery.findAllTier();
        const halls = await movieQuery.findAllHall();
        res.render('admin_create_movie', { tiers: tiers, halls: halls });
    } catch (err) {
        console.error(err);
        res.status(500).send("Error loading form");
    }
};

exports.createMovie = async (req, res) => {
    try {
        const { title, duration, date, price, hall_id, tier_id, language_id, genres, description } = req.body;
        const imgName = req.file ? req.file.filename : null;

        await movieQuery.createMovie({
            title,
            duration: duration + ' mins',
            date,
            price: Number(price),
            hall_id: Number(hall_id),
            tier_id: Number(tier_id),
            language_id: Number(language_id),
            description,
            img: imgName,
            time: '12:00',
            genres: genres ? (Array.isArray(genres) ? genres.map(Number) : [Number(genres)]) : []
        });

        res.redirect('/');
    } catch (error) {
        console.error(error);
        res.status(500).send("Error creating movie");
    }
};

exports.deleteMovie = async (req, res) => {
    try {
        if (!req.session.user || req.session.user.type_id != 2) {
            return res.send('access denied.'); 
        }
        await movieQuery.deleteMovie(req.params.id);
        res.redirect('/'); 
    } catch (err) {
        console.error(err);
        res.status(500).render('error', { error: 'Error' });
    }
};