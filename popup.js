
var list_data = [];
var list_data_Copy = [];
var variable = 1;
var variable_1 = 1;
var variable_2 = 1;
var variable_3 = 1;
var variable_4 = 1;

function fetchData(record) {
    var table = $('#productsTable');
    var bsrAvrg = $('#bsrAvrg');
    var reviewsAvrg = $('#reviewsAvrg');
    var salesAvrg = $('#salesAvrg');
    var priceAvrg = $('#prcAvrg');
    var loader = $('#loader');

    table.find("tbody tr").remove();
    bsrAvrg.find("b").remove();
    reviewsAvrg.find("b").remove();
    salesAvrg.find("b").remove();
    priceAvrg.find("b").remove();
    loader.remove();

    let index = 1;
    let n_sales = 0;
    let n_bsr = 0;
    let n_reviews = 0;
    let n_price = 0;
    let bsrTotal = 0;
    let reviewsTotal = 0;
    let salesTotal = 0;
    let priceTotal = 0;

    ////Need to write sorting implementation here!!!!!

    record.forEach(function(product) 
    {
        let title_1 = product.title;
        let rating_1 = product.rating;
        let reviews_1 = product.reviews;
        let url_1 = product.URL;
        let price_1 = product.price;
        let BSR_1 = product.BSR;
        let sales_1 = product.sales;
        let sponsor_1 = product.sponsor;
        
        product_extended = {
            title: title_1,
            rating: rating_1,
            reviews: reviews_1,
            URL: url_1,
            price: price_1,
            BSR: BSR_1,
            sales: sales_1,
			sponsor: sponsor_1
        };
        list_data.push(product_extended);
    });

    for(let z = 0; z < list_data.length; ++z)
    {
        if(list_data[z].BSR == '0')
            list_data[z].sales = '0';
    }

    //////start from here!!!!
    for(let i = 0; i < list_data.length; ++i)
    {
        if(list_data[i].title)
        {
            if(list_data[i].BSR != "None" && list_data[i].BSR != "Error"){
                bb=list_data[i].BSR.replace(/\,/g,'');					//Removing the commos from the number and keep it in decimal format. 
				bb=parseInt(bb,10);
				bsrTotal = bsrTotal + bb;
                n_bsr++;

                cc=list_data[i].sales.replace(/\,/g,'');					//Removing the commos from the number and keep it in decimal format. 
				cc=parseInt(cc,10);
                salesTotal = salesTotal + cc;
                n_sales++;
            }

            if(list_data[i].price != '0')
            {
                ee = list_data[i].price.substr(1,);
                ee=ee.replace(/\,/g,'')
                priceTotal = priceTotal + parseInt(ee,10);
                n_price++;

            }

            if(list_data[i].reviews != "-")
            {
               dd=list_data[i].reviews.replace(/\,/g,'');				//Removing the commos from the number and keep it in decimal format.
			   dd=parseInt(dd,10);
			   reviewsTotal = reviewsTotal + dd;
            }
            
			//Table rows get populated here
			if(list_data[i].sponsor == 'y')
				table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color:black;'><span >AD </span>"+"->"+ list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");
			else
				table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color:black;'>" + list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");            

			index++; 
            n_reviews++;
        }
    }

    for(let i = 0; i < list_data.length; ++i)
        list_data_Copy[i] = list_data[i];
    //The average values at the top of the extension page (bsr, reviews, sales).
         
    let bsrAverage = Math.floor(bsrTotal / n_bsr);
	bsrAverage=bsrAverage.toLocaleString();                         //The number is formated with commas as thousands separators by using toLocaleString().
    let reviewsAverage  = Math.floor(reviewsTotal / n_reviews);
	reviewsAverage=reviewsAverage.toLocaleString();
    let salesAverage  = Math.floor(salesTotal / n_sales);
	salesAverage=salesAverage.toLocaleString();
    let priceAverage = Math.floor(priceTotal / n_price);
    priceAverage=priceAverage.toLocaleString();

    bsrAvrg.append("<b>" + bsrAverage + "</b>");
    reviewsAvrg.append("<b>" + reviewsAverage + "</b>");
    salesAvrg.append("<b>" + salesAverage + "</b>");
    priceAvrg.append("<b>$" + priceAverage +"</b>");

    document.getElementById("ProductInfo").style.display = "block";
}


window.addEventListener('load', async function(evt) {
    let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    // Inject the content script into the current page 
    chrome.scripting.executeScript({ 
        target: {tabId: tab.id}, 
        files: ['content.js' ]
    }); 

});

 // Listen for message from content.js 
 chrome.runtime.onMessage.addListener(function(message) {
    fetchData(message);
});


document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('ap');
    btn.addEventListener('click', function() {
        var table = $('#productsTable');
        var loader = $('#loader');
        let index = 1;
        
        table.find("tbody tr").remove();
        loader.remove();
        
            ////Need to write sorting implementation here!!!!!
        
        function sortAccendingPrice()
        {
            for(let i =0; i < list_data.length-1; ++i )
            {
                for(let j = i+1; j < list_data.length; ++j)
                {
                    let value_1 = list_data[i].price;
                    let value_2 = value_1.substr(1,);
                    value_2= parseFloat(value_2.replaceAll(',',''));
        
                    let value_3 = list_data[j].price;
                    let value_4 = value_3.substr(1,);
                    value_4= parseFloat(value_4.replaceAll(',',''));
        
                    if(value_2 > value_4)
                    {
                        let a1 = list_data[i];
                        list_data[i] = list_data[j];
                        list_data[j] = a1;
                    }
                    else  
                        continue;
        
                }
            }
            
            variable = variable - 1;
        }

        function sortDescendingPrice()
        {
            for(let i =0; i < list_data.length-1; ++i )
            {
                for(let j = i+1; j < list_data.length; ++j)
                {
                    let value_1 = list_data[i].price;
                    let value_2 = value_1.substr(1,);
                    value_2= parseFloat(value_2.replaceAll(',',''));
        
                    let value_3 = list_data[j].price;
                    let value_4 = value_3.substr(1,);
                    value_4= parseFloat(value_4.replaceAll(',',''));
        
                    if(value_2 < value_4)
                    {
                        let a1 = list_data[i];
                        list_data[i] = list_data[j];
                        list_data[j] = a1;
                    }
                    else  
                        continue;
        
                }
            }

            variable = variable + 1;

        }

        if(variable == 1)
        {
            sortAccendingPrice();
        }
        
        else
        {
            sortDescendingPrice();
        }
        
        
        
        for(let i = 0; i < list_data.length; ++i)
        {
            if(list_data[i].title)
            {
  
                    //Table rows get populated here
                if(list_data[i].sponsor == 'y')
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color: black;'><span >AD </span>"+"->"+ list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");
                else
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color: black;'>" + list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");            
        
                index++; 
            }
        }

    });
});

document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('refresh');
    btn.addEventListener('click', function() {
        var table = $('#productsTable');
        var loader = $('#loader');
        let index = 1;
        
        table.find("tbody tr").remove();
        loader.remove();
        
            ////Need to write sorting implementation here!!!!!
    
        for(let i = 0; i < list_data_Copy.length; ++i)
        {
            if(list_data_Copy[i].title)
            {
  
                    //Table rows get populated here
                if(list_data_Copy[i].sponsor == 'y')
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data_Copy[i].URL + " target='_blank'><font size=2 style='color: black;'><span >AD </span>"+"->"+ list_data_Copy[i].title + "</font></a></td><td><font size=2>" + list_data_Copy[i].price + "</font></td><td><font size=2>" + list_data_Copy[i].rating + "</font></td><td><font size=2>" + list_data_Copy[i].reviews + "<font></td><td><font size=2>" + list_data_Copy[i].BSR + "</font></td><td><font size=2>" + list_data_Copy[i].sales + "<font></td></tr>");
                else
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data_Copy[i].URL + " target='_blank'><font size=2 style='color: black;'>" + list_data_Copy[i].title + "</font></a></td><td><font size=2>" + list_data_Copy[i].price + "</font></td><td><font size=2>" + list_data_Copy[i].rating + "</font></td><td><font size=2>" + list_data_Copy[i].reviews + "<font></td><td><font size=2>" + list_data_Copy[i].BSR + "</font></td><td><font size=2>" + list_data_Copy[i].sales + "<font></td></tr>");            
        
                index++; 
            }
        }

    });
});


document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('ar');
    btn.addEventListener('click', function() {
        var table = $('#productsTable');
        var loader = $('#loader');
        let index = 1;
        
        table.find("tbody tr").remove();
        loader.remove();
        
            ////Need to write sorting implementation here!!!!!
        
        function sortAccendingRating()
        {
            for(let i =0; i < list_data.length-1; ++i )
            {
                for(let j = i+1; j < list_data.length; ++j)
                {
                    let value_1 = list_data[i].rating;
                    let value_2 = parseFloat(value_1);

                    let value_3 = list_data[j].rating;
                    let value_4 = parseFloat(value_3);

                    if(value_2 > value_4)
                    {
                        let a1 = list_data[i];
                        list_data[i] = list_data[j];
                        list_data[j] = a1;
                    }
                    else  
                        continue;

                }
            }
            
            variable_1 = variable_1 - 1;
        }

        function sortDescendingRating()
        {
            for(let i =0; i < list_data.length-1; ++i )
            {
                for(let j = i+1; j < list_data.length; ++j)
                {
                    let value_1 = list_data[i].rating;
                    let value_2 = parseFloat(value_1);

                    let value_3 = list_data[j].rating;
                    let value_4 = parseFloat(value_3);

                    if(value_2 < value_4)
                    {
                        let a1 = list_data[i];
                        list_data[i] = list_data[j];
                        list_data[j] = a1;
                    }
                    else  
                        continue;

                }
            } 

            variable_1 = variable_1 + 1;

        }
        
        if(variable_1 == 1)
        {
            sortAccendingRating();
        }
        else
        {
            sortDescendingRating();
        }

        for(let i = 0; i < list_data.length; ++i)
        {
            if(list_data[i].title)
            {
  
                    //Table rows get populated here
                if(list_data[i].sponsor == 'y')
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color: black;'><span >AD </span>"+"->"+ list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");
                else
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color: black;'>" + list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");            
        
                index++; 
            }
        }
    });
});


document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('are');
    btn.addEventListener('click', function() {
        var table = $('#productsTable');
        var loader = $('#loader');
        let index = 1;
        
        table.find("tbody tr").remove();
        loader.remove();
        
            ////Need to write sorting implementation here!!!!!
        function sortAccendingReviews()
        {
            for(let i =0; i < list_data.length-1; ++i )
            {
                for(let j = i+1; j < list_data.length; ++j)
                {
                    let value_1 = list_data[i].reviews;
                    value_1=value_1.replaceAll(',','');
                    let value_2 = parseInt(value_1);

                    let value_3 = list_data[j].reviews;
                    value_3=value_3.replaceAll(',','');
                    let value_4 = parseInt(value_3);

                    if(value_2 > value_4)
                    {
                        let a1 = list_data[i];
                        list_data[i] = list_data[j];
                        list_data[j] = a1;
                    }
                    else  
                        continue;

                }
            } 

            variable_2 = variable_2 - 1;
        }

        function sortDescendingReviews()
        {
            for(let i =0; i < list_data.length-1; ++i)
            {
                for(let j = i+1; j < list_data.length; ++j)
                {
                    let value_1 = list_data[i].reviews;
                    value_1=value_1.replaceAll(',','');
                    let value_2 = parseInt(value_1);

                    let value_3 = list_data[j].reviews;
                    value_3=value_3.replaceAll(',','');
                    let value_4 = parseInt(value_3);

                    if(value_2 < value_4)
                    {
                        let a1 = list_data[i];
                        list_data[i] = list_data[j];
                        list_data[j] = a1;
                    }
                    else  
                        continue;

                }
            }
            
            variable_2 = variable_2 + 1;
        }

        if(variable_2 == 1)
        {
            sortAccendingReviews();
        }
        else
        {
            sortDescendingReviews();
        }
        
        
        for(let i = 0; i < list_data.length; ++i)
        {
            if(list_data[i].title)
            {
  
                    //Table rows get populated here
                if(list_data[i].sponsor == 'y')
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color: black;'><span >AD </span>"+"->"+ list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");
                else
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color: black;'>" + list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");            
        
                index++; 
            }
        }

    });
});


document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('absr');
    btn.addEventListener('click', function() {
        var table = $('#productsTable');
        var loader = $('#loader');
        let index = 1;
        
        table.find("tbody tr").remove();
        loader.remove();
        
            ////Need to write sorting implementation here!!!!!
        function sortAccendingBSR()
        {
            for(let i =0; i < list_data.length-1; ++i )
            {
                for(let j = i+1; j < list_data.length; ++j)
                {
                    let value_1 = list_data[i].BSR;
                    value_1=value_1.replaceAll(',','');
                    let value_2 = parseInt(value_1);

                    let value_3 = list_data[j].BSR;
                    value_3=value_3.replaceAll(',','');
                    let value_4 = parseInt(value_3);

                    if(value_2 > value_4)
                    {
                        let a1 = list_data[i];
                        list_data[i] = list_data[j];
                        list_data[j] = a1;
                    }
                    else  
                        continue;

                }
            }
            
            variable_3 = variable_3 - 1;
        }

        function sortDescendingBSR()
        {
            for(let i =0; i < list_data.length-1; ++i )
            {
                for(let j = i+1; j < list_data.length; ++j)
                {
                    let value_1 = list_data[i].BSR;
                    value_1=value_1.replaceAll(',','');
                    let value_2 = parseInt(value_1);

                    let value_3 = list_data[j].BSR;
                    value_3=value_3.replaceAll(',','');
                    let value_4 = parseInt(value_3);

                    if(value_2 < value_4)
                    {
                        let a1 = list_data[i];
                        list_data[i] = list_data[j];
                        list_data[j] = a1;
                    }
                    else  
                        continue;

                }
            }

            variable_3 = variable_3 + 1;

        }

        if(variable_3 == 1)
        {
            sortAccendingBSR();
        }
        else
        {
            sortDescendingBSR();
        }
        
        
        
        for(let i = 0; i < list_data.length; ++i)
        {
            if(list_data[i].title)
            {
  
                    //Table rows get populated here
                if(list_data[i].sponsor == 'y')
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color: black;'><span >AD </span>"+"->"+ list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");
                else
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color: black;'>" + list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");            
        
                index++; 
            }
        }

    });
});


document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('as');
    btn.addEventListener('click', function() {
        var table = $('#productsTable');
        var loader = $('#loader');
        let index = 1;
        
        table.find("tbody tr").remove();
        loader.remove();
        
            ////Need to write sorting implementation here!!!!!
        
        function sortAccendingSales()
        {
            for(let i =0; i < list_data.length-1; ++i )
            {
                for(let j = i+1; j < list_data.length; ++j)
                {
                    let value_1 = list_data[i].sales;
                    value_1=value_1.replaceAll(',','');
                    let value_2 = parseInt(value_1);

                    let value_3 = list_data[j].sales;
                    value_3=value_3.replaceAll(',','');
                    let value_4 = parseInt(value_3);

                    if(value_2 > value_4)
                    {
                        let a1 = list_data[i];
                        list_data[i] = list_data[j];
                        list_data[j] = a1;
                    }
                    else  
                        continue;

                }
            } 
            variable_4 = variable_4 - 1;
        }

        function sortDescendingSales()
        {
            for(let i =0; i < list_data.length-1; ++i )
            {
                for(let j = i+1; j < list_data.length; ++j)
                {
                    let value_1 = list_data[i].sales;
                    value_1=value_1.replaceAll(',','');
                    let value_2 = parseInt(value_1);

                    let value_3 = list_data[j].sales;
                    value_3=value_3.replaceAll(',','');
                    let value_4 = parseInt(value_3);

                    if(value_2 < value_4)
                    {
                        let a1 = list_data[i];
                        list_data[i] = list_data[j];
                        list_data[j] = a1;
                    }
                    else  
                        continue;

                }
            }
            variable_4 = variable_4 + 1;

        }

        if(variable_4 == 1)
        {
            sortAccendingSales();
        }
        else
        {
            sortDescendingSales();
        }
        
        
        for(let i = 0; i < list_data.length; ++i)
        {
            if(list_data[i].title)
            {
  
                    //Table rows get populated here
                if(list_data[i].sponsor == 'y')
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color: black;'><span >AD </span>"+"->"+ list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");
                else
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color: black;'>" + list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");            
        
                index++; 
            }
        }

    });
});

document.addEventListener('DOMContentLoaded', function () {
    var btn = document.getElementById('ds');
    btn.addEventListener('click', function() {
        var table = $('#productsTable');
        var loader = $('#loader');
        let index = 1;
        
        table.find("tbody tr").remove();
        loader.remove();
        
            ////Need to write sorting implementation here!!!!!
        
        sortDescendingSales();
        
        for(let i = 0; i < list_data.length; ++i)
        {
            if(list_data[i].title)
            {
  
                    //Table rows get populated here
                if(list_data[i].sponsor == 'y')
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color: black;'><span >AD </span>"+"->"+ list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");
                else
                    table.append("<tr><td><font size=2>" + index + "</font></td><td style='max-width: 40px; text-overflow: ellipsis; overflow: hidden; white-space: nowrap;'><a href="+ list_data[i].URL + " target='_blank'><font size=2 style='color: black;'>" + list_data[i].title + "</font></a></td><td><font size=2>" + list_data[i].price + "</font></td><td><font size=2>" + list_data[i].rating + "</font></td><td><font size=2>" + list_data[i].reviews + "<font></td><td><font size=2>" + list_data[i].BSR + "</font></td><td><font size=2>" + list_data[i].sales + "<font></td></tr>");            
        
                index++; 
            }
        }

    });
});
