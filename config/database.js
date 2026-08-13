const mongoose = require('mongoose');

module.exports.conenct = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log(('Connect Database Successfully!'));
    } catch (error){
        console.log('Connect Database Failed!', error)
    }
}