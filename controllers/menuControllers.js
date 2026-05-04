const Menu = require("../models/Menu");

const getMenu = async (req, res) => {
    try{
        const menu = await Menu.find();
        res.json(menu);
    } catch (error) {
        console.log(error);
        res.status(500).json({message : error.message});
    }
}

module.exports = { getMenu };