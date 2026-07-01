//create weekly product catalogue using the following
      //  #featured Products
     //   #New arrivals
     //   #On-sale items
     //note: include promotional products at the startTransition;

     //products in stock/store
     const featuredProducts = ["Laptop", "Headphones", "Smartwatch"];
     const newArrivals = ["4k Monitors","BlueTooth Mouse", "Gaming Mouse"];
     const onSaleProducts = ["Tablet", "Wireless keyboard","Mini-soundbars"];

     //promotional item to be added & making the new weekly catalogue using spread

     //for an array of items(spread it);
     const promotionalItems = ["Gift Card","Smart googles"];
     const newWeeklyCatalogue = [...promotionalItems, ...featuredProducts, ...newArrivals, ...onSaleProducts];
     
     // for a single item, you add direct as shown
     //const promotionalitem = "Wrist-band"
     //const newWeeklyCatalogue = [promotionalItem, ...featuredProducts, ...newArrivals, ...onSaleProducts];
     
     
     //test to confirm the new catalogue is updated

     console.log(newWeeklyCatalogue);     

