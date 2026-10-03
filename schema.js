const Joi = require('joi');

// const listingSchema = joi.object({
//     listing : Joi.object({   //// schema validation ke according listing ek obj. honi chahiye or ye required honi chahiye means jab bhi koy req. aaye uske andr listing name ki obj. honi chahiye
//         title : Joi.string().required(),
//         description : Joi.string().required(),
//         location : Joi.string().required(),
//         country : Joi.string().required(),
//         price : Joi.number().required().min(0),
//         image : Joi.string().allow("", null)  /// jo hmari image hai vo jruri nhi ki requried ho vha hum allow krenge ki vo empty bhi ho skti hai or null bhi
//     })
// })



/// export this object 
module.exports.listingSchema = Joi.object({
    listing : Joi.object({   //// schema validation ke according listing ek obj. honi chahiye or ye required honi chahiye means jab bhi koy req. aaye uske andr listing name ki obj. honi chahiye
        title : Joi.string().required(),
        description : Joi.string().required(),
        location : Joi.string().required(),
        country : Joi.string().required(),
        price : Joi.number().required().min(0),
        image: Joi.object({
            filename: Joi.string().allow("", null),
            url: Joi.string().allow("", null)
        })  /// jo hmari image hai vo jruri nhi ki requried ho vha hum allow krenge ki vo empty bhi ho skti hai or null bhi
    }).required()
});

module.exports.reviewSchema = Joi.object({
    review: Joi.object({
        rating: Joi.number().required().min(1).max(5),
        comment: Joi.string().required(),
    }).required(),
});