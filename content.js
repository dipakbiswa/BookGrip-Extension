
//invoke scrape function
extensionData();

//input: nodeList
async function extensionData(){

    //find all items on the results page
    let data;

    //table rows layout
    var search_results = document.querySelectorAll('.s-result-item.s-asin')


    //check which results need to be scraped
    if(search_results.length > 0){
        //get each item's product page and scrape info
        data = await parallelCall(search_results)
    }
    
    //send scraped data to extension
    chrome.runtime.sendMessage(data);
}


//input: nodeList(), where .length() > 0
//returns data for extension table
async function parallelCall(list_of_products){
    let promises = []
    let results = []

    //loop through rows of Search Result page
    for(var i=0; i<list_of_products.length; i++){

        let product_row = list_of_products[i];
        console.log(product_row)
		
		// getting sponsored products
        try
        {            
            var sponsored = product_row.querySelector('span.puis-label-popover-default > span.a-color-secondary').innerText;
            if(sponsored == "Sponsored")
                sponsored = 'y';        
        }
        catch(error)
        {
            sponsored = 'n';
        } 
		
        try{
            let url = product_row.querySelector('.a-link-normal.a-text-normal').href;
            console.log(url)

            if(url){
                // promises.push(ParseProductInfo(url, product_row));
                promises.push(FetchProductInfo(url, product_row, sponsored));
            }
            // productPage.then((result)=>{console.log(result)})
        } catch(error){
            console.log(error);
            continue;
        }
		
    }
    const data = await Promise.all(promises)
            
    // store data into object
    data.forEach(({ data }) => {
        results = [...results, data];
    });
    
    //console.log({data})
    return data;

}

async function FetchProductInfo(url, result, sponsored){
    try{
        let product = await fetch(url)
        .then(res => res.text())
        .then((responseText) => {
            const doc = new DOMParser().parseFromString(responseText, 'text/html');
            return scrapeProductPage(doc, url, sponsored);

        }).catch((err) => {
            console.log(err)
            return "Error"
        })

        return product

    }
    catch (error) {
        console.log(result)
        console.log(error)
        return " "
    }
}

function scrapeProductPage(dom, url, sponsored){

    let product = null;
    try{

        
        try
        {
            var productTitle = dom.querySelector('#productTitle').innerText;
        }
        catch(error)
        {
            productTitle = "No Title";
        }
        try
        {
            var productReviews = dom.querySelector('#acrCustomerReviewText').innerText.split(" ")[0];
        }
        catch(error)
        {
            productReviews = "0";
        }
        try
        {
            var productRating = dom.querySelector('#acrPopover').innerText.trim().slice(0, 3);

        }
        catch(error)
        {
            
            productRating = "0";

        }
        //let productRating = dom.querySelector('#acrPopover').innerText.trim().slice(0, 3);
        try
        {
            var productPrice= dom.querySelector('span.a-price > span.a-offscreen').innerText;
        }
        catch(error)
        {
            productPrice = '$0';
        }

        let bsrinfo = scrapeBSR(dom);
        try{
            aa=bsrinfo.replace(/\,/g,'');							//Removing the commos from the number and keep it in decimal format.
			aa=parseInt(aa,10);
			var monthly_sales = Math.floor(95341*aa**(-0.456));
			monthly_sales=monthly_sales.toLocaleString();           //The number is formated with commas as thousands separators by using toLocaleString().
        }
        catch(error)
        {
            monthly_sales = '0';
        }	
       

        product = {
            title: productTitle,
            rating: productRating,
            reviews: productReviews,
            URL: url,
            price: productPrice,
            BSR: bsrinfo,
            sales: monthly_sales,
			sponsor: sponsored
        }
        
    }
    catch(error){
        console.log(error)
    }

    return product != null ? product : 0;

}




function scrapeBSR(dom){
    let bsrInfo;

    try{
        //product info approach
        const product_info_table = dom.querySelector('#productDetails_detailBullets_sections1')
        // console.log(tableRows.child)
        const tableRows = product_info_table.children[0]

        if (tableRows.children[1].innerText.includes("Best Sellers Rank")){
            bsrInfo = tableRows.children[1].innerText
            let r2 = bsrInfo.search("#")
            let temp = bsrInfo.slice(r2+1, -1).split(" ")
            return temp[0];
        }

        else if (tableRows.children[2].innerText.includes("Best Sellers Rank")){
            bsrInfo = tableRows.children[2].innerText
            let r2 = bsrInfo.search("#")
            let temp = bsrInfo.slice(r2+1, -1).split(" ")
            return temp[0];
        }

        else if (tableRows.children[3].innerText.includes("Best Sellers Rank")){
            bsrInfo = tableRows.children[3].innerText
            let r2 = bsrInfo.search("#")
            let temp = bsrInfo.slice(r2+1, -1).split(" ")
            return temp[0];
        }

        else if (tableRows.children[4].innerText.includes("Best Sellers Rank")){
            bsrInfo = tableRows.children[4].innerText
            let r2 = bsrInfo.search("#")
            let temp = bsrInfo.slice(r2+1, -1).split(" ")
            return temp[0];
        }
        
        else if (tableRows.children[5].innerText.includes("Best Sellers Rank")){
            bsrInfo = tableRows.children[5].innerText
            let r2 = bsrInfo.search("#")
            let temp = bsrInfo.slice(r2+1, -1).split(" ")
            return temp[0];
        }

        else if (tableRows.children[6].innerText.includes("Best Sellers Rank")){
            bsrInfo = tableRows.children[6].innerText
            let r2 = bsrInfo.search("#")
            let temp = bsrInfo.slice(r2+1, -1).split(" ")
            return temp[0];
        }
    } catch(e){
        if(e instanceof TypeError){
            try{
                //product details approach
                const productDetails = dom.querySelector('#detailBulletsWrapper_feature_div')
                if(productDetails.children[3].innerText.includes("Best Sellers Rank")){
                    bsrInfo = productDetails.children[3].innerText
                    let r2 = bsrInfo.search("#")
                    let temp = bsrInfo.slice(r2+1, -1).split(" ")
                    return temp[0]
                }
            } catch(e2){
                console.log(e2)
            }
        }
    }

    return '0';

}

