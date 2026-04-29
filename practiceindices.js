/*Task 1: Create a multi-dimensional array with nine books and/or movies of your
choice.
Task 2: Access and log all the elements in the array using bracket notation with
numbers.
Task 3: Access and log all the elements in the array using bracket notation with
variables as indices. Use the variables row and item.
Task 4: Write a loop that prints all the items on the second shelf*/
let booksList = [["B1","B2","B3"],
                ["B4","B5","B6"],
                ["B7","B8","B9"]];
//let moviesList = ["m1","m2","m3","m4","m5","m6","m7","m8","m9"];
console.log(booksList);
let row = 2;
let item = 1;
console.log(booksList[row][item]);
for(let i=0; i< booksList[1].length; i++){
    console.log(booksList[1][i]);
}
/*for(let book of bookList[1])
{
    console.log(book);
}*/