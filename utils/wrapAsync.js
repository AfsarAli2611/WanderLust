// function wrapAsync(fn) {
//     return function(req, res, next) {
//         fn(req, res, next).catch(next);
//     }
// }

///// we can dirctly export wrap Async and also convert into arrow function 
module.exports = (fn) => {
    return (req, res, next) => {
        fn(req, res, next).catch(next);
    }
}
