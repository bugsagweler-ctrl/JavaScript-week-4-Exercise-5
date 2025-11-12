// TODO: Create a multiline string using template literals
const multilineString =`
JavaScript (JS) is a programming language and 
core technology of the Web, 
alongside HTML and CSS. `;

console.log(multilineString)
// TODO: Create a function that uses template literals for HTML generation 
function template(heading, heading1, paragraph) {
   return `
    <html>
      <head>
        <title>${heading}</title>
      </head>
      <body>
        <h1>${heading1}</h1>
        <p>${paragraph}</p>
      </body>
    </html>`
  ;
  
};
console.log(template("JavaScript", "Functions", "Functions are fundamental building blocks in all programming."));  
// TODO: Convert regular functions to arrow functions 
const arrowedTemplate = (heading, heading1, paragraph) => {
    return `
    <div>
        <h1>${heading}</h1>
        <h2>${heading1}</h2>
        <p>${paragraph}</p>
    </div>
    `;
  };
  
console.log(arrowedTemplate("JavaScript", "Functions", "Functions are fundamental building blocks in all programming.")); 
// TODO: Use arrow functions with array methods 
const numbers=[1, 2, 3, 4, 5]
const doubledNumbers = numbers.map(number => number * 2);
console.log(doubledNumbers);