CREATE DATABASE IF NOT EXISTS farmlokal;
USE farmlokal;

CREATE TABLE products (
  id INT PRIMARY KEY,
  title VARCHAR(255),
  description TEXT,
  category VARCHAR(100),
  price DECIMAL(10,2),
  rating DECIMAL(3,2),
  stock INT,
  brand VARCHAR(100),
  thumbnail TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  INDEX idx_category (category),
  INDEX idx_price (price),
  INDEX idx_title (title)
);

INSERT INTO products 
(id, title, description, category, price, rating, stock, brand, thumbnail)
VALUES
(1,'Essence Mascara Lash Princess','The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects.','beauty',9.99,2.56,99,'Essence','https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp'),

(2,'Eyeshadow Palette with Mirror','The Eyeshadow Palette with Mirror offers a versatile range of eyeshadow shades.','beauty',19.99,2.86,34,'Glamour Beauty','https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/thumbnail.webp'),

(3,'Powder Canister','The Powder Canister is a finely milled setting powder designed to set makeup and control shine.','beauty',14.99,4.64,89,'Velvet Touch','https://cdn.dummyjson.com/product-images/beauty/powder-canister/thumbnail.webp'),

(4,'Red Lipstick','The Red Lipstick is a classic and bold choice for adding a pop of color to your lips.','beauty',12.99,4.36,91,'Chic Cosmetics','https://cdn.dummyjson.com/product-images/beauty/red-lipstick/thumbnail.webp'),

(5,'Red Nail Polish','The Red Nail Polish offers a rich and glossy red hue for vibrant and polished nails.','beauty',8.99,4.32,79,'Nail Couture','https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/thumbnail.webp'),

(6,'Calvin Klein CK One','CK One by Calvin Klein is a classic unisex fragrance.','fragrances',49.99,4.37,29,'Calvin Klein','https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/thumbnail.webp'),

(7,'Chanel Coco Noir Eau De','Coco Noir by Chanel is an elegant and mysterious fragrance.','fragrances',129.99,4.26,58,'Chanel','https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/thumbnail.webp'),

(8,'Dior J\'adore','J\'adore by Dior is a luxurious and floral fragrance.','fragrances',89.99,3.8,98,'Dior','https://cdn.dummyjson.com/product-images/fragrances/dior-jadore/thumbnail.webp'),

(9,'Dolce Shine Eau de','Dolce Shine by Dolce & Gabbana is a vibrant and fruity fragrance.','fragrances',69.99,3.96,4,'Dolce & Gabbana','https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/thumbnail.webp'),

(10,'Gucci Bloom Eau de','Gucci Bloom by Gucci is a floral and captivating fragrance.','fragrances',79.99,2.74,91,'Gucci','https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/thumbnail.webp'),

(11,'Annibale Colombo Bed','The Annibale Colombo Bed is a luxurious and elegant bed frame.','furniture',1899.99,4.77,88,'Annibale Colombo','https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/thumbnail.webp'),

(12,'Annibale Colombo Sofa','The Annibale Colombo Sofa is a sophisticated and comfortable seating option.','furniture',2499.99,3.92,60,'Annibale Colombo','https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/thumbnail.webp'),

(13,'Bedside Table African Cherry','The Bedside Table in African Cherry is a stylish and functional addition.','furniture',299.99,2.87,64,'Furniture Co.','https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/thumbnail.webp'),

(14,'Knoll Saarinen Executive Conference Chair','Modern and ergonomic chair for office or conference room.','furniture',499.99,4.88,26,'Knoll','https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/thumbnail.webp'),

(15,'Wooden Bathroom Sink With Mirror','Unique and stylish bathroom sink with mirror.','furniture',799.99,3.59,7,'Bath Trends','https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/thumbnail.webp'),

(16,'Apple','Fresh and crisp apples, perfect for snacking.','groceries',1.99,4.19,8,'Generic','https://cdn.dummyjson.com/product-images/groceries/apple/thumbnail.webp'),

(17,'Beef Steak','High-quality beef steak.','groceries',12.99,4.47,86,'Generic','https://cdn.dummyjson.com/product-images/groceries/beef-steak/thumbnail.webp'),

(18,'Cat Food','Nutritious cat food for your feline friend.','groceries',8.99,3.13,46,'Generic','https://cdn.dummyjson.com/product-images/groceries/cat-food/thumbnail.webp'),

(19,'Chicken Meat','Fresh and tender chicken meat.','groceries',9.99,3.19,97,'Generic','https://cdn.dummyjson.com/product-images/groceries/chicken-meat/thumbnail.webp'),

(20,'Cooking Oil','Versatile cooking oil for daily use.','groceries',4.99,4.8,10,'Generic','https://cdn.dummyjson.com/product-images/groceries/cooking-oil/thumbnail.webp'),

(21,'Cucumber','Crisp and hydrating cucumbers.','groceries',1.49,4.07,84,'Generic','https://cdn.dummyjson.com/product-images/groceries/cucumber/thumbnail.webp'),

(22,'Dog Food','Specially formulated dog food.','groceries',10.99,4.55,71,'Generic','https://cdn.dummyjson.com/product-images/groceries/dog-food/thumbnail.webp'),

(23,'Eggs','Fresh eggs for cooking or breakfast.','groceries',2.99,2.53,9,'Generic','https://cdn.dummyjson.com/product-images/groceries/eggs/thumbnail.webp'),

(24,'Fish Steak','Quality fish steak for cooking.','groceries',14.99,3.78,74,'Generic','https://cdn.dummyjson.com/product-images/groceries/fish-steak/thumbnail.webp'),

(25,'Green Bell Pepper','Fresh green bell pepper.','groceries',1.29,3.25,33,'Generic','https://cdn.dummyjson.com/product-images/groceries/green-bell-pepper/thumbnail.webp'),

(26,'Green Chili Pepper','Spicy green chili pepper.','groceries',0.99,3.66,3,'Generic','https://cdn.dummyjson.com/product-images/groceries/green-chili-pepper/thumbnail.webp'),

(27,'Honey Jar','Pure and natural honey.','groceries',6.99,3.97,34,'Generic','https://cdn.dummyjson.com/product-images/groceries/honey-jar/thumbnail.webp'),

(28,'Ice Cream','Creamy and delicious ice cream.','groceries',5.49,3.39,27,'Generic','https://cdn.dummyjson.com/product-images/groceries/ice-cream/thumbnail.webp'),

(29,'Juice','Refreshing fruit juice.','groceries',3.99,3.94,50,'Generic','https://cdn.dummyjson.com/product-images/groceries/juice/thumbnail.webp'),

(30,'Kiwi','Nutrient-rich kiwi fruit.','groceries',2.49,4.93,99,'Generic','https://cdn.dummyjson.com/product-images/groceries/kiwi/thumbnail.webp');

