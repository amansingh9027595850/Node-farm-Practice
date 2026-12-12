const fs = require('fs');
const http = require('http');
const url = require('url');
/// Synchronus way of reading and writing files
// const textIn = fs.readFileSync('./1-node-farm/final/txt/read-this.txt', 'utf-8');
// console.log(textIn);

// const textOut = `This is what we Know about the avacado: ${textIn}. \nCreated on ${Date.now()}`;
// fs.writeFileSync('./1-node-farm/final/txt/output.txt' , textOut)

/// Asynchronus way of reading and writing files
// fs.readFile('./1-node-farm/final/txt/start.txt','utf-8', (err, data1)=>{
//     if(err) return console.log('ERROR! 💥');
//     console.log(data1);
//     fs.readFile(`./1-node-farm/final/txt/${data1}.txt`, 'utf-8', (err, data2)=>{
//         if(err) return console.log('ERROR! 💥');
//         fs.readFile('./1-node-farm/final/txt/append.txt', 'utf-8', (err, data3)=>{
//             if(err) return console.log('ERROR! 💥');
//             console.log(data3);
//             fs.writeFile('./1-node-farm/final/txt/final.txt',`${data2}\n${data3}`, 'utf-8', (err)=>{
//                 if(err) return console.log('ERROR! 💥');
//                 console.log('Your file has been written! 😁');
//             }
//         )
//     })
//     })
// })

/// Msking a simple server
const replaceTemplate = (temp, product)=>{
    let outPut= temp.replace(/{%PRODUCTNAME%}/g, product.productName);
    outPut = outPut.replace(/{%IMAGE%}/g, product.image);
    outPut = outPut.replace(/{%QUANTITY%}/g, product.quantity);
    outPut = outPut.replace(/{%PRICE%}/g, product.price);
    outPut = outPut.replace(/{%ID%}/g, product.id);
    outPut = outPut.replace(/{%FROM%}/g, product.from);
    outPut = outPut.replace(/{%NUTRIENTS%}/g, product.nutrients);
    outPut = outPut.replace(/{%QUANTITY%}/g, product.quantity);
    outPut = outPut.replace(/{%DESCRIPTION%}/g, product.description);
    if (!product.organic) outPut = outPut.replace(/{%NOT_ORGANIC%}/g, 'not-organic');

    return outPut;
}


const tempOverview = fs.readFileSync(`${__dirname}/1-node-farm/final/templates/template-overview.html`, 'utf-8');
const tempCard = fs.readFileSync(`${__dirname}/1-node-farm/final/templates/template-card.html`, 'utf-8');
const tempProduct = fs.readFileSync(`${__dirname}/1-node-farm/final/templates/template-product.html`, 'utf-8');

const data = fs.readFileSync(`${__dirname}/1-node-farm/final/dev-data/data.json`,'utf-8');
const dataObj = JSON.parse(data);

const server = http.createServer((req, res)=>{
   const {query, pathname} = url.parse(req.url, true);

   // Overview page
   if(pathname==='/' || pathname==='/overview'){
    const cardsHtml = dataObj.map(el => replaceTemplate(tempCard,el)).join();
    const outPut = tempOverview.replace('{%PRODUCT_CARDS%}', cardsHtml);
    res.writeHead(200, {
        'content-type': 'text/html'
    });

    res.end(outPut);
   }
   // Product page
   else if(pathname==='/product'){
    const product = dataObj[query.id]; 
    const outPut = replaceTemplate(tempProduct, product)
    
    res.writeHead(200, {
        'content-type': 'text/html'
    });
    res.end(outPut);
   }
   // API
   else if(pathname==='/api'){
    res.writeHead(200,{
        'content-type': 'application/json'
    });
    res.end(data);
   }
   // Not found
   else{
    res.writeHead(404,{
        'content-type': 'text/html',
        'my-own-header': 'hello-world'
    })
    res.end('<h1>Page not found!</h1>')
   }
})

server.listen(8000,'127.0.0.1',()=>{
    console.log('Listening to request on localhost:8000');
})