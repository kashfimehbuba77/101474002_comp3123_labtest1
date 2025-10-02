//Question 01: ES6 Features

function lowerCaseWords(mixedArray) {
    return new Promise((resolve, reject) => {
        if (!Array.isArray(mixedArray)) {
            return reject(new Error("Input must be an array"));
        } else {
            const filtered = mixedArray.filter(item => typeof item === 'string');
            if (filtered.length === 0) {
                return reject(new Error("No string elements found in the array"));
            } else{
                const lowerCased = filtered.map(str => str.toLowerCase());
                return resolve(lowerCased); 
            }
        }
   })
}

//Provided input
const mixedArray = ['PIzZA', 10, true, 25, false, 'Wings'];

lowerCaseWords(mixedArray)
    .then(result => console.log(result)) 
    .catch(error => console.error(error.message));
