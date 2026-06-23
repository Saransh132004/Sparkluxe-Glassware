import React, { useState } from "react";
import "./ProductDescription.css";

const ProductDescription = ({ product, onClose, onAddToCart }) => {
  // Initialize default size to "Small"
  const [selectedSize, setSelectedSize] = useState("Small");
  const [buttonText, setButtonText] = useState("Add to Cart");
  const [isSuccessAnimationVisible, setIsSuccessAnimationVisible] = useState(
    false
  );

  const handleSizeChange = (size) => {
    setSelectedSize(size);
  };

  const handleAddToCart = () => {
    // Get the price for the selected product and size
    const price = productPrices[product.name][selectedSize];

    // Call the addToCart function to add the product to the cart with the selected size and price
    onAddToCart({ ...product, size: selectedSize, price });

    // Show the success animation
    setIsSuccessAnimationVisible(true);

    // Reset the button text to "Add to Cart" after 2 seconds
    setTimeout(() => {
      setButtonText("Add to Cart");
      setIsSuccessAnimationVisible(false);
    }, 2000);
  };

  const productPrices = {
    "MARGARITA 6PCS": {
      Small: 1962,
      Large: 1962,
    },
    "COCKTAIL 6PCS": {
      Small: 1962,
      Large: 1962,
    },
    "BURGANDY 6PCS": {
      Small: 1962,
      Large: 1962,
    },
    "FLUTE CHAMPAGNE 6PCS": {
      Small: 1853,
      Large: 1853,
    },
    "BORDEAUX 6PCS": {
      Small: 1962,
      Large: 1962,
    },
    "WATER GOBLET 6PCS": {
      Small: 1762,
      Large: 1762,
    },
    "RED WINE 6PCS": {
      Small: 1853,
      Large: 1853,
    },
    "WHITE WINE 6PCS": {
      Small: 1853,
      Large: 1853,
    },
    "HI BALL 6PCS": {
      Small: 1050,
      Large: 1050,
    },
    "CUBA HURRICANE 6PCS": {
      Small: 2373,
      Large: 2373,
    },
    "WHISKY SET 7PCS": {
      Small: 7725,
      Large: 7725,
    },
    "ROUND BOTTLE 1PC": {
      Small: 4125,
      Large: 4125,
    },
    "FLUTE GOBLET 6PCS": {
      Small: 4975,
      Large: 4975,
    },
    "WATER GOBLET 6PCS": {
      Small: 4975,
      Large: 4975,
    },
    
    "WHISKY BOTTLE 1PC": {
      Small: 4125,
      Large: 4125,
    },
    "WINE GOBLET 6PCS": {
      Small: 4975,
      Large: 4975,
    },
    "CHAMPAGNE GOBLET 6PCS": {
      Small: 5125,
      Large: 5125,
    },
    "TATTOO GOBLET 6PCS": {
      Small: 4975,
      Large: 4975,
    },
    "DOF TUMBLER 6PCS": {
      Small: 2625,
      Large: 2625,
    },
    "CLESSIDRA TUMBLER 6PCS": {
      Small: 3725,
      Large: 3725,
    },
    "WHITE WINE GOBLET 6PCS": {
      Small: 5375,
      Large: 5375,
    },
    "ARIA GOBLET 6PCS": {
      Small: 5625,
      Large: 5625,
    },
    "INVINO GOBLET 6PCS": {
      Small: 5625,
      Large: 5625,
    },
    "CHAMPAGNE GOBLET 6PCS": {
      Small: 5125,
      Large: 5125,
    },
    "LYS MUG SET": {
      Small: 540,
      Large: 600,
    },
    "VERSAILLES MUG SET": {
      Small: 570 ,
      Large: 612,
    },
    "PLAYBOY BEER MUG": {
      Small: 500 ,
      Large: 610,
    },
    "EIFFEL MUG SET": {
      Small: 540,
      Large: 600,
    },
    "LOIRE MUG SET": {
      Small: 400,
      Large: 520,
    },
    "LUGANO BEER MUG": {
      Small: 290,
      Large: 500,
    },
    "COSY MUG SET": {
      Small: 290,
      Large: 500,
    },
    "CAPRICE MUG SET": {
      Small: 290,
      Large: 500,
    },
    "PROVENCE GLASS": {
      Small: 290 ,
      Large: 500,
    },
    "PRISME GLASS": {
      Small: 480,
      Large: 930,
    },
    "MANHATTAN GLASS": {
      Small: 540,
      Large: 600,
    },
    "PURE GLASS": {
      Small: 560,
      Large: 630,
    },
    "HEXAGONE GLASS": {
      Small: 512,
      Large: 650,
    },
    "GIGOGNE GLASS": {
      Small: 270,
      Large: 590,
    },
    "BISTRO GLASS": {
      Small: 450,
      Large: 610,
    },
    "AMALFI GLASS": {
      Small: 420,
      Large: 580 ,
    },
    "Duralex Prisme 12pcs set": {
      Small:  2200,
      Large:  2200 ,
    },
 "RCR Marilyn Crystal cup set 6pcs": {
      Small: 1200,
      Large: 1200,
    },
 "Duralex Picardie 18pc Clear Drinking Glasses & Tumbler Set": {
      Small: 6100,
      Large: 6100 ,
    },
 "Decanter 1pc + alkemist goblet 6pcs": {
      Small: 10000,
      Large: 10000 ,
    },
 "RCR oasis wine goblet set 6pcs": {
      Small: 3000,
      Large: 3000 ,
    },
 "BABLY Whiskey Decanter Set + Elegant Liquor Glass 6pcs": {
      Small: 2500,
      Large: 2500,
    },
 "RCR decanter + wine glass 1pcs": {
      Small: 1000,
      Large: 1000 ,
    },
 "RCR Melodia glass set 6pcs": {
      Small: 2700,
      Large: 2700 ,
    },
  "DURALEX PICARDIE SET OF 6": {
      Small:  1950,
      Large:  1950 ,
    },
    "RCR Ego Glass 18 Piece Set": {
      Small: 7000,
      Large: 7000 ,
    },
    "RCR Melodia Crystal": {
      Small: 2999,
      Large: 2999,
    },
    "Rcr Adagio Crystal White Wines Goblet": {
      Small: 2840 ,
      Large: 2840 ,
    },
    "RCR Brillante Crystal Short colored Whisky Water tumbler set of 6pcs": {
      Small: 7000,
      Large: 7000 ,
    },
    "RCR Opera Drink Set, 7pcs": {
      Small: 4200,
      Large: 4200,
    },
    "Duralex Amalfi Acqua Set of 4 Shot Glasses": {
      Small: 4000,
      Large: 4000 ,
    },
    "RCR TATTOO": {
      Small: 1962,
      Large: 1962,
    },
    


  };

  // Define descriptions for each product
  const productDescriptions = {
    // Define descriptions for your products here
    "MARGARITA 6PCS": (
      <div>
        <p>
          <strong>Product Code: 1015M2</strong>
          <br />
          Ocean’s oversized design collection of stemware, is perfect
          for serving wine. The oversized bowl helps increase the surface area of
          wine and encourage wine aromas to be released while swirling. Studies
          have shown that larger wine glasses can also increase the pleasure
          derived from drinking wine, which may in turn increase the desire to
          order more. 
        </p>
        <p>
          <br />
          <b>Small : </b>12 oz (345 ml)
        </p>
      </div>
    ),
    "COCKTAIL 6PCS":  (
      <div>
        <p>
          <strong>Product Code: 1015C10</strong>
          <br />
          Ocean’s oversized design collection of stemware, is perfect
          for serving wine. The oversized bowl helps increase the surface area of
          wine and encourage wine aromas to be released while swirling. Studies
          have shown that larger wine glasses can also increase the pleasure
          derived from drinking wine, which may in turn increase the desire to
          order more. 
        </p>
        <p>
          <br />
          <b>Small : </b>10 oz (285 ml)
        </p>
      </div>
    ),
    "BURGANDY 6PCS": (
      <div>
        <p>
          <strong>Product Code: 1015D22</strong>
          <br />
          Ocean’s oversized design collection of stemware, is perfect
          for serving wine. The oversized bowl helps increase the surface area of
          wine and encourage wine aromas to be released while swirling. Studies
          have shown that larger wine glasses can also increase the pleasure
          derived from drinking wine, which may in turn increase the desire to
          order more. 
        </p>
        <p>
          <br />
          <b>Small : </b>22 3⁄4 oz (650 ml)
        </p>
      </div>
    ),

    "FLUTE CHAMPAGNE 6PCS": (
      <div>
        <p>
          <strong>Product Code: 1015F07</strong>
          <br />
          Ocean’s oversized design collection of stemware, is perfect
          for serving wine. The oversized bowl helps increase the surface area of
          wine and encourage wine aromas to be released while swirling. Studies
          have shown that larger wine glasses can also increase the pleasure
          derived from drinking wine, which may in turn increase the desire to
          order more. 
        </p>
        <p>
          <br />
          <b>Small : </b>7 1⁄4 oz (210 ml)
        </p>
      </div>
    ),
   
    "BORDEAUX 6PCS": (
      <div>
        <p>
          <strong>Product Code: 1015A21</strong>
          <br />
          Ocean’s oversized design collection of stemware, is perfect
          for serving wine. The oversized bowl helps increase the surface area of
          wine and encourage wine aromas to be released while swirling. Studies
          have shown that larger wine glasses can also increase the pleasure
          derived from drinking wine, which may in turn increase the desire to
          order more. 
        </p>
        <p>
          <br />
          <b>Small : </b>21 oz (600 ml)
        </p>
      </div>
    ),

    "WATER GOBLET 6PCS": (
      <div>
        <p>
          <strong>Product Code:1015G15</strong>
          <br />
          Ocean’s oversized design collection of stemware, is perfect
          for serving wine. The oversized bowl helps increase the surface area of
          wine and encourage wine aromas to be released while swirling. Studies
          have shown that larger wine glasses can also increase the pleasure
          derived from drinking wine, which may in turn increase the desire to
          order more. 
        </p>
        <p>
          <br />
          <b>Small : </b>15 oz (425 ml)
        </p>
      </div>
    ),

    "RED WINE 6PCS": (
      <div>
        <p>
          <strong>Product Code:1015R15</strong>
          <br />
          Ocean’s oversized design collection of stemware, is perfect
          for serving wine. The oversized bowl helps increase the surface area of
          wine and encourage wine aromas to be released while swirling. Studies
          have shown that larger wine glasses can also increase the pleasure
          derived from drinking wine, which may in turn increase the desire to
          order more. 
        </p>
        <p>
          <br />
          <b>Small : </b>15 oz (425 ml)

        </p>
      </div>
    ),

    "WHITE WINE 6PCS": (
      <div>
        <p>
          <strong>Product Code:1015W12</strong>
          <br />
          Ocean’s oversized design collection of stemware, is perfect
          for serving wine. The oversized bowl helps increase the surface area of
          wine and encourage wine aromas to be released while swirling. Studies
          have shown that larger wine glasses can also increase the pleasure
          derived from drinking wine, which may in turn increase the desire to
          order more. 
        </p>
        <p>
          <br />
          <b>Small : </b>12 1⁄4 oz (350 ml)

        </p>
      </div>
    ),

    "HI BALL 6PCS": (
      <div>
        <p>
          <strong>Product Code:1B19212</strong>
          <br />
          Ocean’s cocktail glassware is here to help. Salsa is the perfect fancy range for cocktails. 
          Whichever one you're in the mood for,  cocktail glasses caters to every cocktail recipe. 
          Choosing the right cocktail glass is not only about presentation, but the taste also. 
          Wide rim glasses are perfect for sipping strong cocktails and can be garnished with cocktail decorations and fruit slices, while taller glasses are ideal for layered cocktails and also leave plenty of extra room for ice. 
        </p>
        <p>
          <br />
          <b>Small : </b>12 1⁄2 oz (355 ml)

        </p>
      </div>
    ),
    "CUBA HURRICANE 6PCS": (
      <div>
        <p>
          <strong>Product Code:1522H16</strong>
          <br />
          Premium and high quality glassware for all types of bars, 
          restaurants, hotels, and home use with exceptional clarity, 
          focusing on creative design, durability, practical and effortlessly stylish.
        </p>
        <p>
          <br />
          <b>Small : </b>15 3⁄4 oz. (450 ml)

        </p>
      </div>
    ),

    "WHISKY SET 7PCS": (
      <div>
        <p>
          <strong>EAN: 8007815515219</strong>
          <br />
          Elegance, unlike fashion, goes beyond time... 
          and knows how to get noticed! Goblets with a modern and unmistakable style, 
          chosen by the most important producers of cocktails and spirits for their advertisements,
          you will also find them on the set of many successful films and above all on the tables of restaurants all over the world.
        </p>
        
      </div>
    ),

    "ROUND BOTTLE 1PC": (
      <div>
        <p>
          <strong>EAN: 8007815515226</strong>
          <br />
          Elegance, unlike fashion, goes beyond time... 
          and knows how to get noticed! Goblets with a modern and unmistakable style, 
          chosen by the most important producers of cocktails and spirits for their advertisements,
          you will also find them on the set of many successful films and above all on the tables of restaurants all over the world.
        </p>
        
      </div>
    ),

    "FLUTE GOBLET 6PCS": (
      <div>
        <p>
          <strong>EAN: 8007815258741</strong>
          <br />
          Elegance, unlike fashion, goes beyond time... 
          and knows how to get noticed! Goblets with a modern and unmistakable style, 
          chosen by the most important producers of cocktails and spirits for their advertisements,
          you will also find them on the set of many successful films and above all on the tables of restaurants all over the world. 
        </p>
        
      </div>
    ),

    "WATER GOBLET 6PCS": (
      <div>
        <p>
          <strong>EAN: 8007815258796</strong>
          <br />
          Elegance, unlike fashion, goes beyond time... 
          and knows how to get noticed! Goblets with a modern and unmistakable style, 
          chosen by the most important producers of cocktails and spirits for their advertisements,
          you will also find them on the set of many successful films and above all on the tables of restaurants all over the world. 
        </p>
        
      </div>
    ),

    "WHISKY BOTTLE 1PC": (
      <div>
        <p>
          <strong>EAN: 8007815515264</strong>
          <br />
          Very deep cuts to enhance the brilliance of Luxion®, a success story that has been among the 5 best-selling lines of our collections for more than 20 years.
        </p>
    
      </div>
    ),

    "WINE GOBLET 6PCS": (
      <div>
        <p>
          <strong>EAN: 8007815258369</strong>
          <br />
          Very deep cuts on the base of the glass to enhance the brilliance of the Luxion®, a success story that has been among the 5 best-selling lines of our collections for more than 20 years.
        </p>
        
      </div>
    ),

    "CHAMPAGNE GOBLET 6PCS": (
      <div>
        <p>
          <strong>EAN: 8007815266388</strong>
          <br />
          Young goblets with a contemporary style that recall the aesthetic lines of Body Art
        </p>
       
      </div>
    ),

    "TATTOO GOBLET 6PCS": (
      <div>
        <p>
          <strong>EAN: 8007815266371</strong>
          <br />
          Young goblets with a contemporary style that recall the aesthetic lines of Body Art
        </p>
        
      </div>
    ),

    "DOF TUMBLER 6PCS": (
      <div>
        <p>
          <strong>EAN: 8007815262441</strong>
          <br />
          Young glasses with a contemporary style that recall the aesthetic lines of Body Art
        </p>
        
      </div>
    ),

"CLESSIDRA TUMBLER 6PCS": (
      <div>
        <p>
          <strong>EAN: 8007815269839</strong>
          <br />
         With a contemporary style that recalls the aesthetic lines of Body Art, Clessidra is ideal as a double shot glass or as an innovative jigger. One of a kind, two glasses and a jigger in one product.
        </p>
        
      </div>
    ),

"WHITE WINE GOBLET 6PCS": (
      <div>
        <p>
          <strong>EAN: 8007815253258</strong>
          <br />
          It is the top of the range of the RCR collections, designed for high-level table furnishings. Thin thicknesses made very resistant to impact by the high density of its patented material, Luxion®. The design of the cup in the corner of maximum curvature indicates the right level of wine to be poured, while the lower conical part of the glass allows you to appreciate the color gradations in their maximum splendour
        </p>
        
      </div>
    ),

"ARIA GOBLET 6PCS": (
      <div>
        <p>
          <strong>EAN: 8007815269761</strong>
          <br />
         It is the top of the range of the RCR collections, designed for high-level table furnishings. Thin thicknesses made very resistant to impact by the high density of its patented material, Luxion®. The design of the cup in the corner of maximum curvature indicates the right level of wine to be poured, while the lower conical part of the glass allows you to appreciate the color gradations in their maximum splendour.
        </p>
        
      </div>
    ),

"INVINO GOBLET 6PCS": (
      <div>
        <p>
          <strong>EAN: 8007815253494</strong>
          <br />
          The line created to satisfy all the needs of wine enthusiasts. Elegant and international goblet at the same time. The Invino I10 glass is recommended by the world champion Sommelier Luca Martini. It is suitable for brandy or fruit distillates, grapes or grape juice. These distillates have very elegant aromas and the alcoholic sensations are reduced by the type of distillation, which is usually done in a bain-marie. The long stem allows you to maintain the temperature of the product, while the shape characterized by a large belly that narrows allows you to convey all the perfumes to our nose
        </p>
        
      </div>
    ),
"CHAMPAGNE GOBLET 6PCS": (
      <div>
        <p>
          <strong>EAN: 8007815253272</strong>
          <br />
           It is the top of the range of the RCR collections, designed for high-level table furnishings. Thin thicknesses made very resistant to impact by the high density of its patented material, Luxion®. The design of the cup in the corner of maximum curvature indicates the right level of wine to be poured, while the lower conical part of the glass allows you to appreciate the color gradations in their maximum splendour.
        </p>
        
      </div>
    ),
"LYS MUG SET": (
      <div>
        <p>
          <strong>Product Code:#DL4018AR06</strong>
          <br />
          Practical, simple, sophisticated. This Duralex Lys Stackable mug will last -- and continue to look great -- through a lifetime of use. The crystal-clear tempered glass is astoundingly strong and shock resistant for hot-and-cold use, and the convenient stackable design saves space in your cupboard. 10 7/8oz. capacity. 
        </p>
        <p>
          <br />
          <b>Small : </b>11 oz (31 cl)
        </p>
      </div>
    ),
"VERSAILLES MUG SET": (
      <div>
        <p>
          <strong>Product Code:#DL4018AR06</strong>
          <br />
          Practical, simple, sophisticated. This Duralex Lys Stackable mug will last -- and continue to look great -- through a lifetime of use. The crystal-clear tempered glass is astoundingly strong and shock resistant for hot-and-cold use, and the convenient stackable design saves space in your cupboard. 10 7/8oz. capacity. 
        </p>
        <p>
          <br />
          <b>Small : </b>11 oz (31 cl)
        </p>
      </div>
    ),
"PLAYBOY BEER MUG": (
      <div>
        <p>
          <strong>Product Code:#DL1043AB06</strong>
          <br />
          The playboy beer mug is the clear choice for serving cocktails and beer. The classic, simple design is made of an extremely high-quality, tempered glass that remains clear and scratch free, even with heavy use.
        </p>
        <p>
          <br />
          <b>Small : </b>8.75 oz (25 cl)
        </p>
      </div>
    ),
"EIFFEL MUG SET": (
      <div>
        <p>
          <strong>Product Code:DL4001AR06</strong>
          <br />
          This set of mugs is a great addition to your glassware. Made of tempered glass, this set of six mugs features a durable construction that is impact and chip resistant. The glass is manufactured to withstand sudden temperature extremes, so it is ideal for hot or cold drinks. It's perfect for Espresso, as the curved design of the mug makes it a versatile piece of glassware and very fashionable at the same time. Features: Tempered glass. Shock and chip resistant. Suitable for hot or cold liquids. Microwave, freezer and dishwasher safe. The Amalfi Espresso Mug is a memorable, chic design for presenting espresso with a dollop of cream or twist of lemon.
        </p>
        <p>
          <br />
          <b>Small : </b>6 oz (17 cl)
        </p>
      </div>
    ),
"LOIRE MUG SET": (
      <div>
        <p>
          <strong>Product Code:DL4001AR06</strong>
          <br />
          This set of mugs is a great addition to your glassware. Made of tempered glass, this set of six mugs features a durable construction that is impact and chip resistant. The glass is manufactured to withstand sudden temperature extremes, so it is ideal for hot or cold drinks. It's perfect for Espresso, as the curved design of the mug makes it a versatile piece of glassware and very fashionable at the same time. Features: Tempered glass. Shock and chip resistant. Suitable for hot or cold liquids. Microwave, freezer and dishwasher safe. The Amalfi Espresso Mug is a memorable, chic design for presenting espresso with a dollop of cream or twist of lemon.
        </p>
        <p>
          <br />
          <b>Small : </b>6 oz (17 cl)
        </p>
      </div>
    ),

"LUGANO BEER MUG": (
      <div>
        <p>
          <strong>Product Code:DL4001AR06</strong>
          <br />
          This set of mugs is a great addition to your glassware. Made of tempered glass, this set of six mugs features a durable construction that is impact and chip resistant. The glass is manufactured to withstand sudden temperature extremes, so it is ideal for hot or cold drinks. It's perfect for Espresso, as the curved design of the mug makes it a versatile piece of glassware and very fashionable at the same time. Features: Tempered glass. Shock and chip resistant. Suitable for hot or cold liquids. Microwave, freezer and dishwasher safe. The Amalfi Espresso Mug is a memorable, chic design for presenting espresso with a dollop of cream or twist of lemon.
        </p>
        <p>
          <br />
          <b>Small : </b>6 oz (17 cl)
        </p>
      </div>
    ),

"COSY MUG SET": (
      <div>
        <p>
          <strong>Product Code:#DL4029AR06</strong>
          <br />
          The Duralex Cosy Mug is made of tempered glass so it is more durable than other glassware. It is not likely to break if dropped. The glass will remain clear, transparent and scratch free so it always look new, even after years of daily use. This 12oz mug features a classic aesthetic and durable construction. Four times stronger than other glass mugs and comfortable and smooth on the lip, the Cosy Mug is sure to be the companion mug at the front of the cabinet for everyday use. When it’s cold outside, the new Duralex Cosy Mug is a comfortable, warming mug to curl up with on the couch or next to the fire.
        </p>
        <p>
          <br />
          <b>Small : </b>12.375 oz (35 cl)
        </p>
      </div>
    ),

"CAPRICE MUG SET": (
      <div>
        <p>
          <strong>Product Code:#DL4026AR06</strong>
          <br />
          This diminutive (3oz) espresso mug is delightful for sipping espresso after dinner or at any favorite daily coffee ritual. The modern design reaches outward at the top and features a round handle. The design drifts from the traditional shape and adds a touch of surprise. Made from tempered glass for strength and clarity, the Caprice mug will last for years. The mug holds the perfect portion of espresso and showcases the flavor, the color and the aroma of the brew. Espresso is always more satisfying when served in crystal clear glass. Comes in a set of 6.
        </p>
        <p>
          <br />
          <b>Small : </b>3.125 oz (9 cl)
        </p>
      </div>
    ),

"PROVENCE GLASS": (
      <div>
        <p>
          <strong>Product Code:#DL1036AB06</strong>
          <br />
         Fly to the South of France! Its design directly inspired by Provençal fabrics will give all your tables a summer air. 

Need a touch of sunshine, a holiday look on your table? Stay with us, with Provence! Its design was inspired by traditional Provençal fabrics to bring that touch of warmth and maybe you'll even hear the crickets sing...
        </p>
        <p>
          <br />
          <b>Small : </b>3 oz
        </p>
      </div>
    ),
"PRISME GLASS": (
      <div>
        <p>
          <strong>Product Code:#DL1031AB06</strong>
          <br />
         Everyday drinkware with a stylish chequered embossed pattern, these tumblers are a sophisticated way to serve soft drinks, juice and water. The simplistic pattern and individual style of this glassware distinguishes itself against plain glass tumblers. Prisme, a patterned tumbler plays with light capturing and reflecting it, giving the beverages inside both depth and tone.
        </p>
        <p>
          <br />
          <b>Small : </b>6 oz (17 cl)
        </p>
      </div>
    ),
"MANHATTAN GLASS": (
      <div>
        <p>
          <strong>Product Code:#DL1056AB06</strong>
          <br />
         This Manhattan glass is manufactured to last as long as its namesake drink and that, by all accounts, has already been since the 1800s. This Manhattan glass comes in three sizes (two low ball and one high ball) and features faceted lines to show off the color of the liquors. The handsome, vintage-style glasses are at home in any home bar or living room. Toughened through a tempering process to withstand the rigors of a professional bar.
        </p>
        <p>
          <br />
          <b>Small : </b> 7 3/8 Oz
        </p>
      </div>
    ),
"PURE GLASS": (
      <div>
        <p>
          <strong>Product Code:#DL1043AB06</strong>
          <br />
         The pure glass is the clear choice for serving cocktails and beer. The classic, simple design is made of an extremely high-quality, tempered glass that remains clear and scratch free, even with heavy use.
        </p>
        <p>
          <br />
          <b>Small : </b>8.75 oz (25 cl)
        </p>
      </div>
    ),
"HEXAGONE GLASS": (
      <div>
        <p>
          <strong>Product Code:#DL1036AB06</strong>
          <br />
         Fly to the South of France! Its design directly inspired by Provençal fabrics will give all your tables a summer air. 

Need a touch of sunshine, a holiday look on your table? Stay with us, with hexagone! Its design was inspired by traditional Provençal fabrics to bring that touch of warmth and maybe you'll even hear the crickets sing...
        </p>
        <p>
          <br />
          <b>Small : </b>3 oz
        </p>
      </div>
    ),
"GIGOGNE GLASS": (
      <div>
        <p>
          <strong>Product Code:#DL1015AB06</strong>
          <br />
       Named after an old French word meaning "nested" and as the name implies, these simple, understated glasses are meant to be stackable and easily stored. The Duralex Gigogne® Tumbler has been a standard for French mothers who covet glassware that is easily handled, shatterproof, and dishwasher safe. Extremely durable tempered glass that is also hygenic and non-porous. Perfect for coffee, wine, juice, parfaits, desserts and more! Made in France.
        </p>
        <p>
          <br />
          <b>Small : </b>3.125 oz (9 cl)
        </p>
      </div>
    ),
"BISTRO GLASS": (
      <div>
        <p>
          <strong>Product Code:#DL1013AB06</strong>
          <br />
      Features a fluted base, which is designed so the glasses effortlessly stack into each other and save you space. Reinforced with Duralex tempered glass and 2.5 times more resistant than standard glass. This glassware is ideal for a wide variety drinks and is highly versatile.
        </p>
        <p>
          <br />
          <b>Small : </b>3.125 oz (9 cl)
        </p>
      </div>
    ),
"AMALFI GLASS": (
      <div>
        <p>
          <strong>Product Code:#DL1001AC04</strong>
          <br />
       This set of tumblers is a great addition to your glassware. Made of tempered glass, this set of four tumblers features a durable construction that is impact and chip resistant. The glass is manufactured to withstand sudden temperature extremes, so it is ideal for hot or cold drinks. This little shot glass is perfect for espresso, wine, or liquor, as the curved design of the mug makes it a versatile piece of glassware and very fashionable at the same time. Features: Tempered glass. Shock and chip resistant. Suitable for hot or cold liquids. Microwave, freezer and dishwasher safe. The Amalfi tumbler is a memorable, chic design.
        </p>
        <p>
          <br />
          <b>Small : </b>2 1/2 oz.
        </p>
      </div>
    ),
    "Duralex Prisme 12pcs set": (
      <div>
        <p>
          <strong></strong>
          <br />
      Set of 12 Prisme Clear Tumblers are functional and stylish & they feel very comfortable in your hand. The Prisme tempered glasses are extremely durable, impact & chip resistant, suitable for hot or cold drinks and conveniently stackable.
        </p>
        <p>
          <br />
          <b>Small : </b>500 ml
        </p>
      </div>
    ),

"RCR Marilyn Crystal cup set 6pcs": (
      <div>
        <p>
          <strong></strong>
          <br />
        RCR Luxion crystal is renowned for being of the highest quality, with a luminous effect which reflects light and gleams. Luxion is the brightest material on the crystal glass panorama, and not only does it look fabulous but it is also dishwasher safe. A set of six, these gorgeous glasses are the perfect companions to a bottle of crisp white wine or a sparkling rosé Wine. If you are looking to refresh your glassware, these 260 ml glasses are a fabulous addition, adding luxury and sparkle to your home. In a beautiful Oasis shape, the glasses will look perfect in any setting and feel lovely to hold. Perfect for gifting.
        </p>
        <p>
        <br />
          <b>Small : </b>260 ml
        </p>
      </div>
    ),

"Duralex Picardie 18pc Clear Drinking Glasses & Tumbler Set": (
      <div>
        <p>
          <strong></strong>
          <br />
       Picardie 18 piece set includes six 8 3/4 ounce tumblers, six 12 ounce tumblers and Six 16 7/8 ounce tumblers
The original french tumbler, made by the company that invented tempered glass
Duralex is 2-1/2 times more resistant to breakage, sudden thermal shock and chipping than normal glass
Duralex glass is very hygienic: it is non-porous and does not absorb liquids, colors or flavors
        </p>
        <p>
          <br />
          <b>Small : </b>16-7/8 oz
        </p>
      </div>
    ),
    "Decanter 1pc + alkemist goblet 6pcs": (
      <div>
        <p>
          <strong>Product Code:#DL1001AC04</strong>
          <br />
      You deserve great drinkware and it doesn't get better than the RCR Alkemist Aperitif Goblet Glass! 
It not only offers strength and durability, but also a timeless style which will not date. 
        </p>
        <p>
          <br />
          <b>Small : </b>532ml
        </p>
      </div>
    ),

"RCR oasis wine goblet set 6pcs": (
      <div>
        <p>
          <strong></strong>
       Great Quality Glass for added sparkle and clarity
Produced in Europe for added beauty
7.5"H x 3.1"D
Perfect compliment to any table top décor
Set of 6 in box, makes a perfect gift for someone special
        </p>
        <p>
          <br />
          <b>Small : </b>7 oz.
        </p>
      </div>
    ),
    "BABLY Whiskey Decanter Set + Elegant Liquor Glass 6pcs": (
      <div>
        <p>
          <strong></strong>
          <br />
       Our elegant and unique whiskey decanter sets are crafted using the classic diamond cutting process. Each piece has been weighed and balanced. This crystal whiskey set is thick and crack resistant that gives you extraordinary sense of clarity. Whether you prefer pristine Scotch or old-school Manhattans, Manhattans and blends, you will be proud to own and display this wine glass and crystal whiskey decanter set.
        </p>
        <p>
          <br />
          <b>Small : </b>1000 ML
        </p>
      </div>
    ),

"RCR decanter + wine glass 1pcs": (
      <div>
        <p>
          <strong></strong>
          <br />
          Hand-made lead-free crystal glass wine bottle
Unbeatable crystal quality: no longer a well-made plastic decanter for your relaxing glass! Made from 100% lead-free crystal, this white wine decanter adds a touch of luxury to your everyday or special wine!
Offer your delicious wine: Remove the wine from the air-restricted bottle and let it flow into our elegant crystal wine decanter. Pour the wine from the bottle into the decanter to make the wine full of oxygen, releasing a rich aroma and taste
Easy to pour out the sloping spout - use our specially designed large sloping top to avoid spillage and dripping. If you are a wine drinker, you will appreciate how our 1500 ml wine respirator enhances the taste.
        </p>
        <p>
          <br />
          <b>Small : </b>Decanter (1.5 L) & Glass (350 ml)
        </p>
      </div>
    ),

"RCR Melodia glass set 6pcs": (
      <div>
        <p>
          <strong></strong>
          <br />
       Set of 6 RCR Melodia Highball Crystal Glasses. Deluxe Crystal RCR Tall Drinking Glasses Ideal for Newlyweds & New Homeowners.
        </p>
        <p>
          <br />
          <b>Small : </b> 350ml
        </p>
      </div>
    ),
    "DURALEX PICARDIE SET OF 6": (
      <div>
        <p>
          <strong></strong>
          <br />
          Long recognised as a design classic, these traditional Picardie 25cl Tumbler Glasses by Duralex are made from tempered glass which makes them shock, 
          chip and thermal resistant as well as chic. Whether you are serving water, sipping your favourite tea or knocking back a pastis,
           this satisfyingly functional set of glasses are the ones to use.
        </p>
        <p>
          <br />
          <b>Small : </b> 25cl
        </p>
      </div>
    ),
    "RCR Ego Glass 18 Piece Set": (
      <div>
        <p>
          <strong></strong>
          <br />
          Add a touch of elegance to your table settings with this RCR Ego Glass Set.
           Complete with wine glasses, champagne flutes, and tumblers for 6, 
           this set is perfect for special parties or everyday use.
            Constructed from the highest quality lead free crystal glass with elegant contoured silhouettes, 
            this set is sure to grab your attention. 
            Made in Italy, this glass set is gift boxed and safe to use in the dishwasher,
           making it the perfect gift for friends and family. 
        </p>
        <p>
          <br />
          <b>Small : </b> 6 x 430ml
        </p>
      </div>
    ),
    "RCR Melodia Crystal": (
      <div>
        <p>
          <strong></strong>
          <br />
       Set of 6 RCR Melodia Highball Crystal Glasses. Deluxe Crystal RCR Tall Drinking Glasses Ideal for Newlyweds & New Homeowners.
        </p>
        <p>
          <br />
          <b>Small : </b> 350ml
        </p>
      </div>
    ),
    "Rcr Adagio Crystal White Wines Goblet": (
      <div>
        <p>
          <strong></strong>
          <br />
          Made in Italy, RCR Luxion crystal is renowned for being of the highest quality, 
          with a luminous effect which reflects light and gleams. 
          Luxion is the brightest material on the crystal glass panorama, 
          and not only does it look fabulous but it is also dishwasher safe.
           A set of six, these gorgeous glasses are the perfect companions to a bottle of crisp white or a sparkling rosé . 
           If you are looking to refresh your glassware,
           these 280 ml glasses are a fabulous addition, adding luxury and sparkl
        </p>
        <p>
          <br />
          <b>Small : </b> 280ml
        </p>
      </div>
    ),
    "RCR Brillante Crystal Short colored Whisky Water tumbler set of 6pcs": (
      <div>
        <p>
          <strong></strong>
          <br />
          Made in Italy, RCR Luxion crystal is renowned for being of the highest quality, with a luminous effect which reflects light and gleams.
          Luxion is the brightest material on the crystal glass panorama, and not only does it look fabulous but it is also dishwasher safe.
        </p>
        <p>
          <br />
          <b>Small : </b> 340 ml
        </p>
      </div>
    ),
    "RCR Opera Drink Set, 7pcs": (
      <div>
        <p>
          <strong></strong>
          <br />
       Set of 6 RCR Melodia Highball Crystal Glasses. Deluxe Crystal RCR Tall Drinking Glasses Ideal for Newlyweds & New Homeowners.
        </p>
        <p>
          <br />
          <b>Small : </b> 350ml
        </p>
      </div>
    ),
    "Duralex Amalfi Acqua Set of 4 Shot Glasses": (
      <div>
        <p>
          <strong></strong>
          <br />
          his set of 8 BREW latte cup from Salt&Pepper is crafted from microwave-safe, borosilicate glass. 
          Minimalist-shaped and double-walled, each heat-retaining  glass will allow you to savour your daily brew like never before.
           Comes gift-boxed for a thoughtful drinkware gift. 
          Salt&Pepper is Fashion For Your Home.
        </p>
        <p>
          <br />
          <b>Small : </b> 240ml
        </p>
      </div>
    ),
    "RCR TATTOO": (
      <div>
        <p>
          <strong></strong>
          <br />
          Young goblets with a contemporary style that recall the aesthetic lines of Body Art        </p>
        <p>
          <br />
          <b>Small : </b> 350ml
        </p>
      </div>
    ),
    "RCR Melodia glass set 6pcs": (
      <div>
        <p>
          <strong></strong>
          <br />
       Set of 6 RCR Melodia Highball Crystal Glasses. Deluxe Crystal RCR Tall Drinking Glasses Ideal for Newlyweds & New Homeowners.
        </p>
        <p>
          <br />
          <b>Small : </b> 350ml
        </p>
      </div>
    ),
    "RCR Melodia glass set 6pcs": (
      <div>
        <p>
          <strong></strong>
          <br />
       Set of 6 RCR Melodia Highball Crystal Glasses. Deluxe Crystal RCR Tall Drinking Glasses Ideal for Newlyweds & New Homeowners.
        </p>
        <p>
          <br />
          <b>Small : </b> 350ml
        </p>
      </div>
    ),



    
    
    // Add descriptions for other products as needed
  };

  return (
    <div className="product-description">
      <div className="product-description-content">
        <img
          src={product.image}
          alt=""
          className="product-description-img"
        />
        <div className="product-description-details">
          <h3 className="product-description-title">{product.name}</h3>
          <p className="product-description-text">
            {productDescriptions[product.name]}
            <br />
            <b>Size: </b>
            <label>
              <input
                type="radio"
                name="size"
                value="Small"
                checked={selectedSize === "Small"}
                onChange={() => handleSizeChange("Small")}
              />
              Small
            </label>
            <label>
              <input
                type="radio"
                name="size"
                value="Large"
                checked={selectedSize === "Large"}
                onChange={() => handleSizeChange("Large")}
              />
              Large
            </label>
            <br />
            <br />
            <b>Selected Size: </b>{selectedSize}
          </p>
          {/* Display the price based on selected product and size */}
          <span className="product-description-price">
            Rs. {productPrices[product.name][selectedSize]}
          </span>
        </div>
      </div>
      <div className="action-buttons">
        <button
          className={`add-to-cart-button ${
            isSuccessAnimationVisible ? "success" : ""
          }`}
          onClick={handleAddToCart}
        >
          {isSuccessAnimationVisible ? (
            // Use a different symbol for success animation (e.g., checkmark)
            "✓"
          ) : (
            buttonText
          )}
        </button>
        <button className="close-button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default ProductDescription;